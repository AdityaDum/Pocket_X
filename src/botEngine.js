import { CARD_CATALOG, CATEGORY_META, createCustomCard } from './cardsData.js';

const CATEGORY_KEYWORDS = [
  { category: 'flights', terms: ['flight', 'flights', 'airline', 'airlines', 'indigo', 'air india', 'vistara', 'akasa', 'makemytrip', 'cleartrip', 'yatra', 'ticket', 'airfare'] },
  { category: 'hotels', terms: ['hotel', 'hotels', 'stay', 'resort', 'taj', 'marriott', 'hyatt', 'oyo', 'airbnb', 'booking.com'] },
  { category: 'dining', terms: ['restaurant', 'restaurants', 'dining', 'dinner', 'lunch', 'cafe', 'coffee', 'bar', 'zomato', 'dineout', 'eazydiner', 'eat'] },
  { category: 'groceries', terms: ['grocery', 'groceries', 'swiggy', 'blinkit', 'zepto', 'bigbasket', 'instamart', 'supermarket', 'food delivery'] },
  { category: 'shopping', terms: ['amazon', 'flipkart', 'myntra', 'nykaa', 'shopping', 'croma', 'apple', 'electronics', 'clothes', 'online'] },
  { category: 'utilities', terms: ['utility', 'utilities', 'electricity', 'bill', 'bills', 'recharge', 'broadband', 'wifi', 'gas', 'water', 'gpay', 'google pay'] },
  { category: 'jewellery', terms: ['jewellery', 'jewelry', 'gold', 'diamond', 'ring', 'necklace', 'tanishq', 'kalyan', 'malabar', 'caratlane', 'luxury'] },
  { category: 'fuel', terms: ['fuel', 'petrol', 'diesel', 'pump', 'hpcl', 'bpcl', 'iocl', 'shell'] },
  { category: 'international', terms: ['international', 'foreign', 'forex', 'abroad', 'usd', 'eur', 'gbp', 'overseas', 'dubai', 'europe', 'usa'] }
];

const KNOWN_MERCHANTS = [
  'smartbuy', 'gyftr', 'amazon', 'flipkart', 'swiggy', 'zomato', 'makemytrip',
  'indigo', 'air india', 'taj', 'marriott', 'bigbasket', 'blinkit', 'zepto',
  'myntra', 'nykaa', 'croma', 'bookmyshow', 'google pay', 'gpay', 'ola', 'uber', 'hyatt', 'tanishq'
];

export function matchCatalogCard(queryText) {
  const normalized = queryText.toLowerCase().trim();
  if (!normalized) return null;

  const exact = CARD_CATALOG.find((c) => c.name.toLowerCase() === normalized);
  if (exact) return exact;

  // Prefer longest name match inside query text
  const sorted = [...CARD_CATALOG].sort((a, b) => b.name.length - a.name.length);
  for (const card of sorted) {
    if (normalized.includes(card.name.toLowerCase())) {
      return card;
    }
  }

  // Fuzzy token match (e.g. "amex mrcc", "hdfc infinia", "sbi cashback")
  const tokens = normalized.split(/\s+/).filter((t) => t.length > 2);
  let bestCard = null;
  let bestHits = 0;
  for (const card of CARD_CATALOG) {
    const hay = `${card.name} ${card.issuer} ${card.type}`.toLowerCase();
    const hits = tokens.filter((t) => hay.includes(t)).length;
    if (hits >= 2 && hits > bestHits) {
      bestHits = hits;
      bestCard = card;
    }
  }
  return bestCard;
}

export function detectNetworkFromText(text) {
  const lower = text.toLowerCase();
  if (lower.includes('amex') || lower.includes('american express')) return 'Amex';
  if (lower.includes('diners')) return 'Diners Club';
  if (lower.includes('rupay')) return 'RuPay';
  if (lower.includes('mastercard') || lower.includes('master card')) return 'Mastercard';
  if (lower.includes('visa')) return 'Visa';
  return null;
}

export function extractCardsFromMessage(text) {
  const lower = text.toLowerCase();
  const isAddIntent = /\b(add|have|hold|got|own|use|wallet|my cards)\b/.test(lower);
  if (!isAddIntent) return [];

  const found = [];
  const seenIds = new Set();

  // First extract any known catalog cards mentioned in the message
  for (const card of CARD_CATALOG) {
    const shortKey = card.name.toLowerCase();
    const issuerPlusLast = `${card.issuer.toLowerCase()} ${card.name.split(' ').slice(-1)[0].toLowerCase()}`;
    if (lower.includes(shortKey) || (card.name.split(' ').length >= 2 && lower.includes(issuerPlusLast))) {
      if (!seenIds.has(card.id)) {
        seenIds.add(card.id);
        found.push({ ...card });
      }
    }
  }

  // Also handle explicit "add <card name> (<type>)" for custom unknown cards
  if (found.length === 0 && /^\s*add\s+/i.test(text)) {
    const cleaned = text.replace(/^\s*add\s+/i, '').trim();
    const network = detectNetworkFromText(cleaned) || 'Visa';
    const strippedName = cleaned.replace(/\((amex|visa|mastercard|diners club|rupay)\)/gi, '').trim();
    if (strippedName.length >= 3) {
      found.push(
        createCustomCard({
          name: strippedName,
          issuer: strippedName.split(' ')[0],
          type: network,
          focus: network === 'Amex' ? 'Rewards & Points' : 'Rewards & Points'
        })
      );
    }
  }

  return found;
}

export function parseSpendScenario(text) {
  const lower = text.toLowerCase();

  let category = null;
  let bestScore = 0;
  for (const entry of CATEGORY_KEYWORDS) {
    let score = 0;
    for (const term of entry.terms) {
      if (lower.includes(term)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      category = entry.category;
    }
  }

  // Extract amount (supports ₹18,000 / 18000 / 18k / rs 4200)
  let amount = 5000;
  const kMatch = lower.match(/(?:₹|rs\.?|inr)?\s*(\d+(?:\.\d+)?)\s*k\b/);
  const numMatch = lower.match(/(?:₹|rs\.?|inr)\s*([\d,]+(?:\.\d+)?)|\b(\d[\d,]{2,})\b/);
  if (kMatch) {
    amount = Math.round(parseFloat(kMatch[1]) * 1000);
  } else if (numMatch) {
    const raw = (numMatch[1] || numMatch[2]).replace(/,/g, '');
    const parsed = parseFloat(raw);
    if (Number.isFinite(parsed) && parsed > 0) amount = parsed;
  }

  const merchant = KNOWN_MERCHANTS.find((m) => lower.includes(m)) || '';

  return {
    category: category || 'shopping',
    categoryDetected: Boolean(category),
    amount,
    merchant
  };
}

export function evaluateWalletForSpend(wallet, scenario) {
  if (!wallet || wallet.length === 0) {
    return { ranked: [], winner: null, runnerUp: null, scenario };
  }

  const { category = 'shopping', amount = 5000, merchant = '' } = scenario;
  const merchantKey = merchant.trim().toLowerCase();

  const ranked = wallet.map((card) => {
    const categoryRate = card.rates?.[category] ?? card.rates?.base ?? 1.0;
    let merchantRate = 0;
    let matchedMerchantBoost = null;

    if (merchantKey && card.merchantBoosts) {
      for (const [key, boostRate] of Object.entries(card.merchantBoosts)) {
        if (merchantKey.includes(key) || key.includes(merchantKey)) {
          if (boostRate > merchantRate) {
            merchantRate = boostRate;
            matchedMerchantBoost = key;
          }
        }
      }
    }

    const effectiveRate = Math.max(categoryRate, merchantRate);
    const estimatedSavings = Math.round((amount * effectiveRate) / 100);

    // Small tie-breaker bonus for rich golden memberships / allowances when rates tie
    const membershipWeight = (card.memberships?.length || 0) * 0.05;
    const score = effectiveRate + membershipWeight;

    return {
      card,
      effectiveRate,
      estimatedSavings,
      matchedMerchantBoost,
      score
    };
  });

  ranked.sort((a, b) => b.score - a.score || b.estimatedSavings - a.estimatedSavings);

  const winner = ranked[0];
  const runnerUp = ranked.length > 1 ? ranked[1] : null;
  const perksOverOthers = buildPerksOverOthers(winner, runnerUp, ranked, scenario);

  return {
    ranked,
    winner,
    runnerUp,
    perksOverOthers,
    scenario
  };
}

function buildPerksOverOthers(winner, runnerUp, ranked, scenario) {
  const { card, effectiveRate, estimatedSavings, matchedMerchantBoost } = winner;
  const categoryName = CATEGORY_META[scenario.category]?.label || scenario.category;
  const bullets = [];

  if (runnerUp) {
    const diffPct = +(effectiveRate - runnerUp.effectiveRate).toFixed(1);
    const diffMoney = Math.max(0, estimatedSavings - runnerUp.estimatedSavings);
    if (diffPct > 0) {
      bullets.push(
        `Beats ${runnerUp.card.name} by +${diffPct}% effective return (+₹${diffMoney.toLocaleString('en-IN')} more back on ₹${scenario.amount.toLocaleString('en-IN')}).`
      );
    } else {
      bullets.push(
        `Ties ${runnerUp.card.name} at ${effectiveRate}% return, winning on extra memberships & milestone allowances.`
      );
    }
  } else {
    bullets.push(
      `Earns ~${effectiveRate}% back (₹${estimatedSavings.toLocaleString('en-IN')} value) on ${categoryName}.`
    );
  }

  if (matchedMerchantBoost) {
    bullets.push(`Portal/merchant boost triggered for "${matchedMerchantBoost}" (${effectiveRate}% rate).`);
  } else if (card.allowances?.length) {
    bullets.push(`Key allowance: ${card.allowances[0]}.`);
  }

  if (card.memberships?.length) {
    bullets.push(`Active memberships/perks: ${card.memberships.slice(0, 2).join(' · ')}.`);
  }

  if (card.type === 'Amex' || card.type === 'Diners Club') {
    const backup = ranked.find((r) => r.card.type === 'Visa' || r.card.type === 'Mastercard');
    if (backup) {
      bullets.push(`Tip: ${card.tip} (Keep ${backup.card.name} handy if ${card.type} isn't accepted.)`);
    } else if (card.tip) {
      bullets.push(`Tip: ${card.tip}`);
    }
  } else if (card.tip) {
    bullets.push(`Tip: ${card.tip}`);
  }

  return bullets;
}
