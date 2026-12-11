import { CARD_CATALOG } from './cardsData.js';
import { getStoredWallet, initSharedNav, saveStoredWallet, syncNavWalletCount } from './nav.js';

initSharedNav();

const issuerFilter = document.getElementById('issuerFilter');
const networkFilter = document.getElementById('networkFilter');
const vaultSearchInput = document.getElementById('vaultSearchInput');
const vaultGrid = document.getElementById('vaultGrid');
const vaultCountText = document.getElementById('vaultCountText');

let wallet = getStoredWallet();

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isInWallet(card) {
  return wallet.some(
    (w) => w.id === card.id || (w.name.toLowerCase() === card.name.toLowerCase() && w.type === card.type)
  );
}

function toggleWalletCard(card) {
  if (isInWallet(card)) {
    wallet = wallet.filter((w) => w.id !== card.id && w.name.toLowerCase() !== card.name.toLowerCase());
  } else {
    wallet.unshift({ ...card });
  }
  saveStoredWallet(wallet);
  syncNavWalletCount();
  renderVault();
}

function renderVault() {
  const issuer = issuerFilter.value;
  const network = networkFilter.value;
  const query = vaultSearchInput.value.trim().toLowerCase();

  const filtered = CARD_CATALOG.filter((card) => {
    if (issuer !== 'ALL' && card.issuer !== issuer) return false;
    if (network !== 'ALL' && card.type !== network) return false;
    if (query) {
      const hay = `${card.name} ${card.issuer} ${card.type} ${card.focus} ${card.memberships.join(' ')} ${card.allowances.join(' ')}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  vaultCountText.textContent = `Showing ${filtered.length} of ${CARD_CATALOG.length} cards`;

  if (filtered.length === 0) {
    vaultGrid.innerHTML = `
      <div class="wallet-empty" style="grid-column: 1 / -1;">
        No cards match those filters. Try clearing your search or switching issuer/network.
      </div>
    `;
    return;
  }

  vaultGrid.innerHTML = filtered
    .map((card) => {
      const added = isInWallet(card);
      const topHighlight = card.memberships[0] || card.allowances[0] || card.focus;
      return `
        <article class="vault-card ${added ? 'is-in-wallet' : ''}">
          <div class="vault-card-top">
            <div>
              <h3>${escapeHtml(card.name)}</h3>
              <div class="card-badges">
                <span class="badge badge-network">${escapeHtml(card.type)}</span>
                <span class="badge badge-focus">${escapeHtml(card.issuer)}</span>
                <span class="badge badge-gold">${escapeHtml(card.focus)}</span>
              </div>
            </div>
            <button
              type="button"
              class="btn btn-sm ${added ? 'btn-ghost' : 'btn-primary'}"
              data-toggle-id="${escapeHtml(card.id)}"
            >
              ${added ? '✓ In Wallet' : '+ Add to Wallet'}
            </button>
          </div>

          <p class="vault-short-perk">${escapeHtml(topHighlight)}</p>

          <!-- Dropdown Button for Detailed Plan & Rates -->
          <details class="plan-dropdown">
            <summary class="dropdown-trigger">
              <span>View Reward Rates &amp; Detailed Plan</span>
              <span class="dropdown-chevron" aria-hidden="true">▾</span>
            </summary>
            <div class="dropdown-body">
              <div class="vault-rates-grid">
                <div><span>✈️ Flights</span><strong>${card.rates.flights}%</strong></div>
                <div><span>🏨 Hotels</span><strong>${card.rates.hotels}%</strong></div>
                <div><span>🍽️ Dining</span><strong>${card.rates.dining}%</strong></div>
                <div><span>💎 Jewellery</span><strong>${card.rates.jewellery}%</strong></div>
                <div><span>🛍️ Shopping</span><strong>${card.rates.shopping}%</strong></div>
                <div><span>⚡ Utilities</span><strong>${card.rates.utilities}%</strong></div>
              </div>

              <div class="vault-section">
                <div class="vault-label">Golden Memberships &amp; Tiers</div>
                <ul class="vault-list">
                  ${card.memberships.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}
                </ul>
              </div>

              <div class="vault-section">
                <div class="vault-label">Allowances &amp; Bonus Perks</div>
                <ul class="vault-list">
                  ${card.allowances.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}
                </ul>
              </div>

              <div class="vault-tip">${escapeHtml(card.tip)}</div>
            </div>
          </details>
        </article>
      `;
    })
    .join('');

  vaultGrid.querySelectorAll('[data-toggle-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = CARD_CATALOG.find((c) => c.id === btn.getAttribute('data-toggle-id'));
      if (chosen) toggleWalletCard(chosen);
    });
  });
}

issuerFilter.addEventListener('change', renderVault);
networkFilter.addEventListener('change', renderVault);
vaultSearchInput.addEventListener('input', renderVault);

renderVault();
