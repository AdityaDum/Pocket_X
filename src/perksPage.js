import { CATEGORY_META } from './cardsData.js';
import { evaluateWalletForSpend } from './botEngine.js';
import { getStoredWallet, initSharedNav } from './nav.js';

initSharedNav();

const simFlights = document.getElementById('simFlights');
const simHotels = document.getElementById('simHotels');
const simDining = document.getElementById('simDining');
const simJewellery = document.getElementById('simJewellery');
const simShopping = document.getElementById('simShopping');

const valFlights = document.getElementById('valFlights');
const valHotels = document.getElementById('valHotels');
const valDining = document.getElementById('valDining');
const valJewellery = document.getElementById('valJewellery');
const valShopping = document.getElementById('valShopping');

const simTotalSpend = document.getElementById('simTotalSpend');
const simSmartSavings = document.getElementById('simSmartSavings');
const simBaselineSavings = document.getElementById('simBaselineSavings');
const simExtraGain = document.getElementById('simExtraGain');
const simBreakdownEl = document.getElementById('simBreakdown');

const wallet = getStoredWallet();

function formatINR(num) {
  return `₹${Math.round(num).toLocaleString('en-IN')}`;
}

function updateSimulation() {
  const inputs = [
    { category: 'flights', slider: simFlights, labelEl: valFlights, multiplier: 12 },
    { category: 'hotels', slider: simHotels, labelEl: valHotels, multiplier: 12 },
    { category: 'dining', slider: simDining, labelEl: valDining, multiplier: 12 },
    { category: 'jewellery', slider: simJewellery, labelEl: valJewellery, multiplier: 12 },
    { category: 'shopping', slider: simShopping, labelEl: valShopping, multiplier: 12 }
  ];

  let totalAnnualSpend = 0;
  let totalSmartValue = 0;
  const rows = [];

  for (const item of inputs) {
    const monthly = Number(item.slider.value) || 0;
    item.labelEl.textContent = `${formatINR(monthly)}/mo`;
    const annual = monthly * item.multiplier;
    totalAnnualSpend += annual;

    if (wallet.length > 0 && annual > 0) {
      const result = evaluateWalletForSpend(wallet, { category: item.category, amount: annual, merchant: '' });
      totalSmartValue += result.winner.estimatedSavings;
      rows.push({
        category: item.category,
        annual,
        winnerName: result.winner.card.name,
        rate: result.winner.effectiveRate,
        saved: result.winner.estimatedSavings
      });
    } else {
      rows.push({
        category: item.category,
        annual,
        winnerName: 'Add cards in Advisor',
        rate: 0,
        saved: 0
      });
    }
  }

  const baseline = Math.round(totalAnnualSpend * 0.01);
  const extraGain = Math.max(0, totalSmartValue - baseline);

  simTotalSpend.textContent = formatINR(totalAnnualSpend);
  simSmartSavings.textContent = formatINR(totalSmartValue);
  simBaselineSavings.textContent = formatINR(baseline);
  simExtraGain.textContent = `+${formatINR(extraGain)}`;

  simBreakdownEl.innerHTML = rows
    .map((r) => {
      const meta = CATEGORY_META[r.category];
      return `
        <div class="sim-row">
          <div>
            <strong>${meta.icon} ${meta.label}</strong>
            <div class="muted">Annual spend: ${formatINR(r.annual)}</div>
          </div>
          <div class="sim-row-right">
            <span class="badge badge-emerald">${r.winnerName}</span>
            <strong>${formatINR(r.saved)} back (${r.rate}%)</strong>
          </div>
        </div>
      `;
    })
    .join('');
}

[simFlights, simHotels, simDining, simJewellery, simShopping].forEach((el) => {
  el.addEventListener('input', updateSimulation);
});

updateSimulation();
