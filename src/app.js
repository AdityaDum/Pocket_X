import { CARD_CATALOG, CATEGORY_META, PRESET_WALLETS, createCustomCard } from './cardsData.js';
import {
  evaluateWalletForSpend,
  extractCardsFromMessage,
  matchCatalogCard,
  parseSpendScenario
} from './botEngine.js';
import { getStoredWallet, initSharedNav, saveStoredWallet, syncNavWalletCount } from './nav.js';

const POPULAR_CHIP_IDS = [
  'hdfc-infinia',
  'amex-platinum-travel',
  'hdfc-regalia-gold',
  'amex-gold-charge',
  'axis-atlas',
  'hsbc-live-plus',
  'icici-amazon-pay'
];

const state = {
  wallet: [],
  lastWinnerId: null
};

// DOM references
const walletCountLabel = document.getElementById('walletCountLabel');
const presetWalletSelect = document.getElementById('presetWalletSelect');
const clearWalletBtn = document.getElementById('clearWalletBtn');

const addCardForm = document.getElementById('addCardForm');
const cardNameInput = document.getElementById('cardNameInput');
const cardSuggestions = document.getElementById('cardSuggestions');
const cardTypeSelect = document.getElementById('cardTypeSelect');
const cardIssuerInput = document.getElementById('cardIssuerInput');
const cardFocusSelect = document.getElementById('cardFocusSelect');
const baseRateInput = document.getElementById('baseRateInput');
const flightRateInput = document.getElementById('flightRateInput');
const diningRateInput = document.getElementById('diningRateInput');
const onlineRateInput = document.getElementById('onlineRateInput');
const membershipInput = document.getElementById('membershipInput');
const popularChipsEl = document.getElementById('popularChips');
const walletListEl = document.getElementById('walletList');

const quickCheckForm = document.getElementById('quickCheckForm');
const spendCategorySelect = document.getElementById('spendCategorySelect');
const spendAmountInput = document.getElementById('spendAmountInput');
const merchantInput = document.getElementById('merchantInput');
const verdictSpotlight = document.getElementById('verdictSpotlight');
const chatMessagesEl = document.getElementById('chatMessages');
const botChatForm = document.getElementById('botChatForm');
const botChatInput = document.getElementById('botChatInput');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function saveWallet() {
  saveStoredWallet(state.wallet);
  syncNavWalletCount();
}

function loadWallet() {
  state.wallet = getStoredWallet();
}

function applyPresetWallet(presetKey) {
  const ids = PRESET_WALLETS[presetKey] || [];
  state.wallet = ids
    .map((id) => CARD_CATALOG.find((c) => c.id === id))
    .filter(Boolean)
    .map((c) => ({ ...c }));
  state.lastWinnerId = null;
  saveWallet();
  renderAll();
}

function addCardToWallet(card) {
  const duplicate = state.wallet.some(
    (c) => c.name.toLowerCase() === card.name.toLowerCase() && c.type.toLowerCase() === card.type.toLowerCase()
  );
  if (duplicate) return false;
  state.wallet.unshift({ ...card });
  saveWallet();
  renderAll();
  return true;
}

function removeCardFromWallet(cardId) {
  state.wallet = state.wallet.filter((c) => c.id !== cardId);
  if (state.lastWinnerId === cardId) state.lastWinnerId = null;
  saveWallet();
  renderAll();
}

function renderAll() {
  renderWalletHeader();
  renderPopularChips();
  renderWalletList();
}

function renderWalletHeader() {
  const count = state.wallet.length;
  walletCountLabel.textContent = `${count} ${count === 1 ? 'card' : 'cards'} in wallet`;
}

function renderPopularChips() {
  popularChipsEl.innerHTML = '';
  for (const id of POPULAR_CHIP_IDS) {
    const card = CARD_CATALOG.find((c) => c.id === id);
    if (!card) continue;
    const isAdded = state.wallet.some((w) => w.id === card.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `chip-btn ${isAdded ? 'is-added' : ''}`;
    btn.textContent = isAdded ? `✓ ${card.name}` : `+ ${card.name}`;
    btn.addEventListener('click', () => {
      if (isAdded) {
        removeCardFromWallet(card.id);
      } else {
        addCardToWallet(card);
      }
    });
    popularChipsEl.appendChild(btn);
  }
}

function renderWalletList() {
  if (state.wallet.length === 0) {
    walletListEl.innerHTML = `
      <div class="wallet-empty">
        Your wallet is empty.<br />
        Add your cards above (e.g. <strong>HDFC Infinia</strong>, <strong>Amex MRCC</strong>) or load a sample wallet to start getting card recommendations.
      </div>
    `;
    return;
  }

  walletListEl.innerHTML = state.wallet
    .map((card) => {
      const isWinner = card.id === state.lastWinnerId;
      const topPerk = card.memberships?.[0] || card.allowances?.[0] || card.tip || '';
      return `
        <article class="credit-card-item ${isWinner ? 'is-winner' : ''}">
          <div class="card-top-line">
            <div>
              <div class="card-name">${escapeHtml(card.name)}</div>
              <div class="card-badges">
                <span class="badge badge-network">${escapeHtml(card.type)}</span>
                <span class="badge badge-focus">${escapeHtml(card.focus)}</span>
                ${isWinner ? '<span class="badge badge-emerald">Best Pick</span>' : ''}
                ${card.memberships?.length ? `<span class="badge badge-gold">${escapeHtml(card.memberships[0])}</span>` : ''}
              </div>
            </div>
            <button class="card-remove-btn" data-remove-id="${escapeHtml(card.id)}" title="Remove card" aria-label="Remove ${escapeHtml(card.name)}">&times;</button>
          </div>
          <div class="card-perks-line">${escapeHtml(topPerk)}</div>
          <div class="card-rates-strip">
            <span>Base: <strong>${card.rates.base}%</strong></span>
            <span>Flights: <strong>${card.rates.flights}%</strong></span>
            <span>Dining: <strong>${card.rates.dining}%</strong></span>
            <span>Shopping: <strong>${card.rates.shopping}%</strong></span>
          </div>
        </article>
      `;
    })
    .join('');

  walletListEl.querySelectorAll('[data-remove-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      removeCardFromWallet(btn.getAttribute('data-remove-id'));
    });
  });
}

function populateFormFromCatalogCard(card) {
  cardNameInput.value = card.name;
  cardTypeSelect.value = card.type;
  cardIssuerInput.value = card.issuer;
  cardFocusSelect.value = card.focus;
  baseRateInput.value = card.rates.base;
  flightRateInput.value = card.rates.flights;
  diningRateInput.value = card.rates.dining;
  onlineRateInput.value = card.rates.shopping;
  membershipInput.value = card.memberships.join(', ');
}

function updateSuggestions() {
  const query = cardNameInput.value.trim().toLowerCase();
  if (!query) {
    cardSuggestions.classList.add('hidden');
    cardSuggestions.innerHTML = '';
    return;
  }

  const matches = CARD_CATALOG.filter(
    (c) =>
      c.name.toLowerCase().includes(query) ||
      c.issuer.toLowerCase().includes(query) ||
      c.type.toLowerCase().includes(query)
  ).slice(0, 6);

  if (matches.length === 0) {
    cardSuggestions.classList.add('hidden');
    cardSuggestions.innerHTML = '';
    return;
  }

  cardSuggestions.innerHTML = matches
    .map(
      (c) => `
        <div class="suggestion-item" data-card-id="${escapeHtml(c.id)}" role="option">
          <span><strong>${escapeHtml(c.name)}</strong></span>
          <span class="suggestion-meta">${escapeHtml(c.type)} · ${escapeHtml(c.focus)}</span>
        </div>
      `
    )
    .join('');

  cardSuggestions.classList.remove('hidden');

  cardSuggestions.querySelectorAll('.suggestion-item').forEach((item) => {
    item.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const chosen = CARD_CATALOG.find((c) => c.id === item.getAttribute('data-card-id'));
      if (chosen) populateFormFromCatalogCard(chosen);
      cardSuggestions.classList.add('hidden');
    });
  });
}

function renderVerdictSpotlight(result) {
  if (!result.winner) {
    verdictSpotlight.classList.remove('hidden');
    verdictSpotlight.innerHTML = `
      <div class="verdict-kicker">No Cards In Wallet</div>
      <p class="muted">Add at least one credit card on the left (or type your cards in chat) so I can compare perks and recommend the best one.</p>
    `;
    return;
  }

  const { winner, ranked, perksOverOthers, scenario } = result;
  const catMeta = CATEGORY_META[scenario.category] || { label: scenario.category, icon: '💳' };
  const merchantTag = scenario.merchant ? ` at ${scenario.merchant}` : '';

  state.lastWinnerId = winner.card.id;
  renderWalletList();

  verdictSpotlight.classList.remove('hidden');
  verdictSpotlight.innerHTML = `
    <div class="verdict-header">
      <div>
        <div class="verdict-kicker">${catMeta.icon} Best Card For ${escapeHtml(catMeta.label)}${escapeHtml(merchantTag)} (₹${scenario.amount.toLocaleString('en-IN')})</div>
        <div class="verdict-card-name">${escapeHtml(winner.card.name)} <span class="badge badge-network">${escapeHtml(winner.card.type)}</span></div>
      </div>
      <div class="verdict-savings-box">
        <div class="verdict-savings-amount">~₹${winner.estimatedSavings.toLocaleString('en-IN')} back</div>
        <div class="verdict-savings-sub">${winner.effectiveRate}% effective value</div>
      </div>
    </div>

    <ul class="perks-bullets">
      ${perksOverOthers.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
    </ul>

    <div class="comparison-grid">
      ${ranked
        .map(
          (entry, idx) => `
          <div class="compare-mini ${idx === 0 ? 'rank-1' : ''}">
            <div class="compare-mini-title">#${idx + 1} ${escapeHtml(entry.card.name)}</div>
            <div class="compare-mini-stat">${entry.effectiveRate}% · ~₹${entry.estimatedSavings.toLocaleString('en-IN')}</div>
            <div class="compare-mini-note">${escapeHtml(entry.card.type)} · ${escapeHtml(entry.card.memberships?.[0] || entry.card.focus)}</div>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

function appendChatMessage(role, htmlContent) {
  const div = document.createElement('div');
  div.className = `msg ${role === 'user' ? 'msg-user' : 'msg-bot'}`;
  div.innerHTML = htmlContent;
  chatMessagesEl.appendChild(div);
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

function runRecommendation(scenario, userLabel) {
  if (userLabel) {
    appendChatMessage('user', escapeHtml(userLabel));
  }

  const result = evaluateWalletForSpend(state.wallet, scenario);
  renderVerdictSpotlight(result);

  if (!result.winner) {
    appendChatMessage(
      'bot',
      'Your wallet is currently empty! Add your cards using the form on the left, or tell me what you hold (e.g. <em>"I have HDFC Infinia and Amex MRCC"</em>).'
    );
    return;
  }

  const { winner, perksOverOthers } = result;
  const catLabel = CATEGORY_META[scenario.category]?.label || scenario.category;
  const bulletHtml = perksOverOthers.map((b) => `<li>${escapeHtml(b)}</li>`).join('');

  appendChatMessage(
    'bot',
    `<strong>Use ${escapeHtml(winner.card.name)} (${escapeHtml(winner.card.type)})</strong> for ${escapeHtml(catLabel)} — earns ~<strong>${winner.effectiveRate}%</strong> (<strong>₹${winner.estimatedSavings.toLocaleString('en-IN')}</strong> value back on ₹${scenario.amount.toLocaleString('en-IN')}).<ul>${bulletHtml}</ul>`
  );
}

// Event Listeners
presetWalletSelect.addEventListener('change', (e) => {
  if (!e.target.value) return;
  applyPresetWallet(e.target.value);
  appendChatMessage('bot', `Loaded the <strong>${escapeHtml(e.target.options[e.target.selectedIndex].text)}</strong> into your wallet. Ask me about any upcoming payment!`);
  e.target.value = '';
});

clearWalletBtn.addEventListener('click', () => {
  state.wallet = [];
  state.lastWinnerId = null;
  saveWallet();
  renderAll();
  verdictSpotlight.classList.add('hidden');
  appendChatMessage('bot', 'Cleared your wallet. Add your cards on the left or tell me which cards you have.');
});

cardNameInput.addEventListener('input', updateSuggestions);
cardNameInput.addEventListener('blur', () => {
  setTimeout(() => cardSuggestions.classList.add('hidden'), 150);
});

addCardForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const rawName = cardNameInput.value.trim();
  if (!rawName) return;

  const catalogMatch = matchCatalogCard(rawName);
  const customRatesEntered =
    baseRateInput.value || flightRateInput.value || diningRateInput.value || onlineRateInput.value || membershipInput.value;

  let newCard;
  if (catalogMatch && !customRatesEntered && catalogMatch.name.toLowerCase() === rawName.toLowerCase()) {
    newCard = {
      ...catalogMatch,
      type: cardTypeSelect.value || catalogMatch.type,
      issuer: cardIssuerInput.value.trim() || catalogMatch.issuer,
      focus: cardFocusSelect.value || catalogMatch.focus
    };
  } else {
    newCard = createCustomCard({
      name: rawName,
      issuer: cardIssuerInput.value.trim(),
      type: cardTypeSelect.value,
      focus: cardFocusSelect.value,
      baseRate: parseFloat(baseRateInput.value),
      flightRate: parseFloat(flightRateInput.value),
      diningRate: parseFloat(diningRateInput.value),
      onlineRate: parseFloat(onlineRateInput.value),
      membershipText: membershipInput.value.trim()
    });
    if (catalogMatch) {
      newCard.merchantBoosts = { ...catalogMatch.merchantBoosts };
      if (!membershipInput.value.trim()) newCard.memberships = [...catalogMatch.memberships];
      if (!customRatesEntered) newCard.rates = { ...catalogMatch.rates };
      newCard.allowances = [...catalogMatch.allowances];
      newCard.tip = catalogMatch.tip;
    }
  }

  const added = addCardToWallet(newCard);
  if (added) {
    appendChatMessage('bot', `Added <strong>${escapeHtml(newCard.name)} (${escapeHtml(newCard.type)})</strong> to your wallet.`);
  } else {
    appendChatMessage('bot', `<strong>${escapeHtml(newCard.name)} (${escapeHtml(newCard.type)})</strong> is already in your wallet.`);
  }

  addCardForm.reset();
});

quickCheckForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const category = spendCategorySelect.value;
  const amount = Math.max(1, parseFloat(spendAmountInput.value) || 5000);
  const merchant = merchantInput.value.trim();
  const label = `Checking best card for ${CATEGORY_META[category]?.label || category}${merchant ? ` (${merchant})` : ''} — ₹${amount.toLocaleString('en-IN')}`;
  runRecommendation({ category, amount, merchant }, label);
});

document.querySelectorAll('.scenario-chips .chip-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const prompt = btn.getAttribute('data-prompt');
    const scenario = parseSpendScenario(prompt);
    spendCategorySelect.value = scenario.category;
    spendAmountInput.value = scenario.amount;
    merchantInput.value = scenario.merchant;
    runRecommendation(scenario, prompt);
  });
});

botChatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = botChatInput.value.trim();
  if (!text) return;
  botChatInput.value = '';

  const addedCards = extractCardsFromMessage(text);
  const scenario = parseSpendScenario(text);

  if (addedCards.length > 0) {
    appendChatMessage('user', escapeHtml(text));
    const addedNames = [];
    for (const c of addedCards) {
      if (addCardToWallet(c)) addedNames.push(`${c.name} (${c.type})`);
    }
    const summary = addedNames.length
      ? `Added to your wallet: <strong>${addedNames.map(escapeHtml).join(', ')}</strong>.`
      : 'Those cards are already in your wallet.';
    appendChatMessage('bot', summary);

    // If the user also asked about a spend in the same sentence, recommend right away
    if (scenario.categoryDetected) {
      runRecommendation(scenario, null);
    }
    return;
  }

  spendCategorySelect.value = scenario.category;
  spendAmountInput.value = scenario.amount;
  merchantInput.value = scenario.merchant;
  runRecommendation(scenario, text);
});

// Boot
initSharedNav();
loadWallet();
renderAll();
appendChatMessage(
  'bot',
  `Welcome to <strong>Pocket X</strong>! Your wallet is loaded with ${state.wallet.length} ${state.wallet.length === 1 ? 'card' : 'cards'}. Ask me something like <em>"Which card for ₹18,000 IndiGo flight?"</em> or add your own cards by name &amp; type on the left.`
);

const params = new URLSearchParams(window.location.search);
const initialCategory = params.get('category') && CATEGORY_META[params.get('category')] ? params.get('category') : 'flights';
const initialAmount = Math.max(1, parseFloat(params.get('amount')) || 18000);
const initialMerchant = params.get('merchant') || (initialCategory === 'flights' ? 'IndiGo' : '');

spendCategorySelect.value = initialCategory;
spendAmountInput.value = initialAmount;
merchantInput.value = initialMerchant;
runRecommendation({ category: initialCategory, amount: initialAmount, merchant: initialMerchant }, null);
