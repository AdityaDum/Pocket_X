export const CATEGORY_META = {
  flights: { label: 'Flights', icon: '✈️' },
  dining: { label: 'Restaurants & Dining', icon: '🍽️' },
  hotels: { label: 'Hotels & Stays', icon: '🏨' },
  shopping: { label: 'Online Shopping', icon: '🛍️' },
  groceries: { label: 'Groceries & Food Delivery', icon: '🛒' },
  utilities: { label: 'Bills & Utilities', icon: '⚡' },
  jewellery: { label: 'Jewellery & Luxury', icon: '💎' },
  fuel: { label: 'Fuel', icon: '⛽' },
  international: { label: 'International Spend', icon: '🌍' }
};

export const CARD_CATALOG = [
  {
    id: 'hdfc-infinia',
    name: 'HDFC Infinia Metal',
    issuer: 'HDFC',
    type: 'Visa',
    focus: 'Travel & Lounge',
    rates: {
      base: 3.3,
      flights: 16.5,
      hotels: 33.0,
      dining: 6.6,
      shopping: 16.5,
      groceries: 6.6,
      utilities: 3.3,
      jewellery: 3.3,
      fuel: 0,
      international: 3.3
    },
    memberships: ['Club Marriott (1st year)', 'Priority Pass Unlimited Lounge', 'Swiggy One / Golf Privileges'],
    allowances: ['5X–10X points via HDFC SmartBuy (1 pt = ₹1 on flights/hotels)', '1% low forex markup via Global Value Program'],
    merchantBoosts: {
      smartbuy: 16.5,
      amazon: 10.0,
      flipkart: 10.0,
      swiggy: 6.6,
      zomato: 6.6,
      taj: 33.0,
      indigo: 16.5
    },
    tip: 'Book flights/hotels or buy brand vouchers through HDFC SmartBuy to unlock 5X–10X reward value.'
  },
  {
    id: 'hdfc-diners-black',
    name: 'HDFC Diners Club Black Metal',
    issuer: 'HDFC',
    type: 'Diners Club',
    focus: 'Travel & Lounge',
    rates: {
      base: 3.3,
      flights: 16.5,
      hotels: 33.0,
      dining: 6.6,
      shopping: 10.0,
      groceries: 6.6,
      utilities: 3.3,
      jewellery: 4.5,
      fuel: 0,
      international: 3.3
    },
    memberships: ['Club Marriott', 'Amazon Prime', 'Swiggy One', 'MMT Black Gold'],
    allowances: ['Unlimited domestic & international lounge access', '2X points on weekend dining', '10,000 bonus points on ₹4L quarterly spend'],
    merchantBoosts: {
      smartbuy: 16.5,
      swiggy: 6.6,
      zomato: 6.6,
      makemytrip: 16.5
    },
    tip: 'Great for weekend dining and SmartBuy travel; keep a Visa/Mastercard backup where Diners isn’t accepted.'
  },
  {
    id: 'hdfc-regalia-gold',
    name: 'HDFC Regalia Gold',
    issuer: 'HDFC',
    type: 'Mastercard',
    focus: 'Rewards & Points',
    rates: {
      base: 1.3,
      flights: 6.5,
      hotels: 13.0,
      dining: 2.6,
      shopping: 6.5,
      groceries: 2.0,
      utilities: 1.3,
      jewellery: 2.0,
      fuel: 0,
      international: 1.3
    },
    memberships: ['Club Vistara Silver / MMT Black Elite', 'Swiggy One', 'Priority Pass (6 intl lounges/yr)'],
    allowances: ['5X points at Marks & Spencer, Nykaa, Myntra, Reliance Digital', '₹1,500 flight voucher at ₹1.5L quarterly spend'],
    merchantBoosts: {
      myntra: 6.5,
      nykaa: 6.5,
      smartbuy: 6.5,
      makemytrip: 6.5
    },
    tip: 'Best when routed through SmartBuy or partner retail stores for 5X points.'
  },
  {
    id: 'hdfc-millennia',
    name: 'HDFC Millennia',
    issuer: 'HDFC',
    type: 'Visa',
    focus: 'Cashback',
    rates: {
      base: 1.0,
      flights: 1.0,
      hotels: 1.0,
      dining: 5.0,
      shopping: 5.0,
      groceries: 5.0,
      utilities: 1.0,
      jewellery: 1.0,
      fuel: 0,
      international: 1.0
    },
    memberships: ['₹1,000 milestone gift voucher on ₹1L quarterly spend'],
    allowances: ['5% direct cashback on Amazon, Flipkart, Swiggy, Zomato, Myntra, Uber (capped ₹1,000/mo)', '1 complimentary domestic lounge per quarter on ₹1L spend'],
    merchantBoosts: {
      amazon: 5.0,
      flipkart: 5.0,
      swiggy: 5.0,
      zomato: 5.0,
      myntra: 5.0,
      uber: 5.0
    },
    tip: 'Ideal for everyday ₹20k/mo partner app shopping & food delivery up to the ₹1,000 monthly cap.'
  },
  {
    id: 'hdfc-tata-neu-infinity',
    name: 'HDFC Tata Neu Infinity',
    issuer: 'HDFC',
    type: 'RuPay',
    focus: 'Co-Branded Shopping',
    rates: {
      base: 1.5,
      flights: 5.0,
      hotels: 5.0,
      dining: 1.5,
      shopping: 5.0,
      groceries: 5.0,
      utilities: 5.0,
      jewellery: 5.0,
      fuel: 0,
      international: 1.5
    },
    memberships: ['NeuPass Tier Benefits across Taj, Tanishq, Air India, BigBasket & 1mg'],
    allowances: ['5% NeuCoins on Tata Neu & Tanishq jewellery (1 NeuCoin = ₹1)', '1.5% NeuCoins on UPI merchant payments (RuPay)', '8 domestic + 4 international lounges/yr'],
    merchantBoosts: {
      bigbasket: 5.0,
      croma: 5.0,
      taj: 5.0,
      tanishq: 5.0,
      'air india': 5.0,
      upi: 1.5
    },
    tip: 'Unbeatable on BigBasket, Air India, Taj & UPI spends via the Tata Neu app (1 NeuCoin = ₹1).'
  },
  {
    id: 'amex-platinum-travel',
    name: 'Amex Platinum Travel',
    issuer: 'Amex',
    type: 'Amex',
    focus: 'Travel & Lounge',
    rates: {
      base: 2.0,
      flights: 6.0,
      hotels: 8.5,
      dining: 2.5,
      shopping: 4.0,
      groceries: 2.0,
      utilities: 2.0,
      jewellery: 7.5,
      fuel: 0,
      international: 2.0
    },
    memberships: ['Taj Experiences Stay Voucher (₹10,000 at ₹4L spend)', 'Priority Pass Membership'],
    allowances: ['40,000 bonus MR points + ₹10,000 Taj voucher on hitting ₹4L annual milestone (~8.5%+ effective return)', '8 complimentary domestic airport lounges/yr'],
    merchantBoosts: {
      taj: 8.5,
      makemytrip: 6.0,
      amazon: 4.5,
      gyftr: 6.0
    },
    tip: 'Every spend counts toward the ₹4L milestone (40k MR points + ₹10k Taj voucher); use Reward Multiplier for extra points.'
  },
  {
    id: 'amex-mrcc',
    name: 'Amex Membership Rewards (MRCC)',
    issuer: 'Amex',
    type: 'Amex',
    focus: 'Rewards & Points',
    rates: {
      base: 1.5,
      flights: 3.5,
      hotels: 5.0,
      dining: 3.5,
      shopping: 4.0,
      groceries: 2.5,
      utilities: 3.5,
      jewellery: 4.0,
      fuel: 1.0,
      international: 1.5
    },
    memberships: ['Amex Gold Collection Redemption Access (18k/24k Karat vouchers)'],
    allowances: ['1,000 bonus points for 4x ₹1,500+ txns/month', '1,000 bonus points on ₹20,000 monthly spend (~5–6% value via Gold Collection)'],
    merchantBoosts: {
      gyftr: 4.5,
      amazon: 4.5,
      swiggy: 4.0
    },
    tip: 'Sweet spot is ₹20,000/month with at least four ₹1,500+ transactions to trigger 2,000 monthly bonus points.'
  },
  {
    id: 'amex-gold-charge',
    name: 'Amex Gold Charge Card',
    issuer: 'Amex',
    type: 'Amex',
    focus: 'Dining & Lifestyle',
    rates: {
      base: 2.0,
      flights: 5.0,
      hotels: 6.5,
      dining: 5.5,
      shopping: 5.0,
      groceries: 3.0,
      utilities: 2.0,
      jewellery: 3.0,
      fuel: 1.0,
      international: 2.0
    },
    memberships: ['Amex Gold Collection (Taj / Marriott / Amazon high-value redemptions)', 'Up to 20% Amex Dining Program discounts'],
    allowances: ['5X points on Reward Multiplier (GyFTR / partner brands)', '1,000 bonus points every month on 6x ₹1,000+ transactions'],
    merchantBoosts: {
      gyftr: 6.5,
      amazon: 5.5,
      swiggy: 5.5,
      zomato: 5.5
    },
    tip: 'Great for six ₹1,000+ monthly spends or Reward Multiplier vouchers for up to 5X points.'
  },
  {
    id: 'axis-atlas',
    name: 'Axis Atlas',
    issuer: 'Axis',
    type: 'Visa',
    focus: 'Travel & Lounge',
    rates: {
      base: 4.0,
      flights: 10.0,
      hotels: 10.0,
      dining: 4.0,
      shopping: 4.0,
      groceries: 4.0,
      utilities: 0,
      jewellery: 4.0,
      fuel: 0,
      international: 4.0
    },
    memberships: ['Silver / Gold / Platinum Milestone Tiers (up to 18 intl + 18 dom lounges)'],
    allowances: ['5 EDGE Miles per ₹100 on airlines, hotels & Travel Edge (worth ~10% transferred 1:2 to Accor/airlines)', '2 EDGE Miles per ₹100 on base spend (~4% travel value)'],
    merchantBoosts: {
      indigo: 10.0,
      'air india': 10.0,
      makemytrip: 10.0,
      taj: 10.0,
      marriott: 10.0
    },
    tip: 'Direct airline and hotel websites earn 5 EDGE Miles/₹100; transfer 1:2 to Accor or partner airlines for ~10% return.'
  },
  {
    id: 'axis-ace',
    name: 'Axis Ace',
    issuer: 'Axis',
    type: 'Visa',
    focus: 'Cashback',
    rates: {
      base: 1.5,
      flights: 1.5,
      hotels: 1.5,
      dining: 4.0,
      shopping: 1.5,
      groceries: 4.0,
      utilities: 5.0,
      jewellery: 1.5,
      fuel: 1.0,
      international: 1.5
    },
    memberships: ['4 complimentary domestic airport lounges/yr'],
    allowances: ['5% flat cashback on bill payments & recharges via Google Pay', '4% cashback on Swiggy, Zomato & Ola', '1.5% unlimited base cashback'],
    merchantBoosts: {
      gpay: 5.0,
      'google pay': 5.0,
      swiggy: 4.0,
      zomato: 4.0,
      ola: 4.0
    },
    tip: 'Pay electricity, broadband, and mobile bills on Google Pay for 5% cashback.'
  },
  {
    id: 'sbi-cashback',
    name: 'SBI Cashback Card',
    issuer: 'SBI',
    type: 'Visa',
    focus: 'Cashback',
    rates: {
      base: 1.0,
      flights: 5.0,
      hotels: 5.0,
      dining: 1.0,
      shopping: 5.0,
      groceries: 5.0,
      utilities: 0,
      jewellery: 1.0,
      fuel: 0,
      international: 5.0
    },
    memberships: ['Auto statement cashback (zero point conversion hassle)'],
    allowances: ['5% direct statement cashback across almost all online merchants (up to ₹5,000/month)', '1% fuel surcharge waiver'],
    merchantBoosts: {
      amazon: 5.0,
      flipkart: 5.0,
      myntra: 5.0,
      indigo: 5.0,
      makemytrip: 5.0,
      swiggy: 5.0
    },
    tip: 'King of universal online shopping & flight websites (up to ₹1L online spend/month = ₹5,000 cashback).'
  },
  {
    id: 'icici-amazon-pay',
    name: 'Amazon Pay ICICI',
    issuer: 'ICICI',
    type: 'Visa',
    focus: 'Co-Branded Shopping',
    rates: {
      base: 1.0,
      flights: 5.0,
      hotels: 5.0,
      dining: 2.0,
      shopping: 5.0,
      groceries: 2.0,
      utilities: 2.0,
      jewellery: 1.0,
      fuel: 1.0,
      international: 1.0
    },
    memberships: ['Lifetime Free Card', 'Up to 15% ICICI Culinary Treats dining discounts'],
    allowances: ['5% unlimited Amazon Pay balance cashback for Prime members (3% non-Prime)', '2% on Amazon Pay partner apps & bill payments'],
    merchantBoosts: {
      amazon: 5.0,
      'amazon pay': 2.0,
      swiggy: 2.0
    },
    tip: 'No upper cap on Amazon 5% cashback for Prime members — unbeatable for big-ticket Amazon purchases.'
  },
  {
    id: 'hsbc-live-plus',
    name: 'HSBC Live+',
    issuer: 'HSBC',
    type: 'Visa',
    focus: 'Dining & Lifestyle',
    rates: {
      base: 1.5,
      flights: 1.5,
      hotels: 1.5,
      dining: 10.0,
      shopping: 1.5,
      groceries: 10.0,
      utilities: 0,
      jewellery: 1.5,
      fuel: 0,
      international: 1.5
    },
    memberships: ['4 complimentary domestic airport lounges/yr', 'BOGO movie offers'],
    allowances: ['10% accelerated cashback on ALL dining, food delivery & groceries (capped ₹1,000/month)', '1.5% unlimited cashback on other spends'],
    merchantBoosts: {
      swiggy: 10.0,
      zomato: 10.0,
      blinkit: 10.0,
      bigbasket: 10.0,
      zepto: 10.0
    },
    tip: 'Use for restaurant bills, Swiggy, Zomato, and Blinkit up to ₹10,000/month for maximum 10% cashback.'
  },
  {
    id: 'icici-sapphiro',
    name: 'ICICI Sapphiro',
    issuer: 'ICICI',
    type: 'Mastercard',
    focus: 'Travel & Lounge',
    rates: {
      base: 1.0,
      flights: 2.0,
      hotels: 2.0,
      dining: 2.0,
      shopping: 1.0,
      groceries: 1.0,
      utilities: 1.0,
      jewellery: 1.0,
      fuel: 0,
      international: 2.0
    },
    memberships: ['BookMyShow BOGO up to ₹500 twice/mo', 'Priority Pass (2 intl + 4 dom lounges/qtr)'],
    allowances: ['2X points on international spend', 'Complimentary golf rounds & Culinary Treats dining discounts'],
    merchantBoosts: {
      bookmyshow: 15.0
    },
    tip: 'Strongest for BookMyShow BOGO movie tickets and airport lounge privileges; weaker on pure cashback.'
  },
  {
    id: 'chase-sapphire-preferred',
    name: 'Chase Sapphire Preferred',
    issuer: 'Chase',
    type: 'Visa',
    focus: 'Travel & Lounge',
    rates: {
      base: 1.25,
      flights: 5.0,
      hotels: 5.0,
      dining: 3.75,
      shopping: 1.25,
      groceries: 3.75,
      utilities: 1.25,
      jewellery: 1.25,
      fuel: 1.25,
      international: 3.0
    },
    memberships: ['Zero Foreign Transaction Fee', 'Primary Rental Car CDW Insurance'],
    allowances: ['5X Chase Travel, 3X Dining & Online Groceries', '10% annual points anniversary bonus + 1:1 Hyatt/airline transfers'],
    merchantBoosts: {
      hyatt: 5.0
    },
    tip: 'Zero forex fee + primary rental car insurance makes it top-tier for international dining & travel.'
  }
];

export const PRESET_WALLETS = {
  starter: ['hdfc-millennia', 'amex-mrcc', 'sbi-cashback'],
  premium: ['hdfc-infinia', 'amex-platinum-travel', 'axis-atlas', 'hsbc-live-plus'],
  everyday: ['icici-amazon-pay', 'axis-ace', 'hdfc-regalia-gold']
};

export function createCustomCard({
  name,
  issuer,
  type,
  focus,
  baseRate,
  flightRate,
  diningRate,
  onlineRate,
  membershipText
}) {
  const base = Number.isFinite(baseRate) && baseRate > 0 ? baseRate : 1.5;
  const flights = Number.isFinite(flightRate) && flightRate > 0 ? flightRate : Math.max(base, focus === 'Travel & Lounge' ? 5.0 : 2.5);
  const dining = Number.isFinite(diningRate) && diningRate > 0 ? diningRate : Math.max(base, focus === 'Dining & Lifestyle' ? 5.0 : 2.5);
  const shopping = Number.isFinite(onlineRate) && onlineRate > 0 ? onlineRate : Math.max(base, focus === 'Cashback' ? 5.0 : 2.5);

  const memberships = membershipText
    ? membershipText.split(',').map((s) => s.trim()).filter(Boolean)
    : [`${focus} Tier Perks`];

  return {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: name.trim(),
    issuer: (issuer || name.split(' ')[0] || 'Custom').trim(),
    type: type || 'Visa',
    focus: focus || 'Rewards & Points',
    isCustom: true,
    rates: {
      base,
      flights,
      hotels: flights,
      dining,
      shopping,
      groceries: Math.max(base, dining * 0.8),
      utilities: base,
      jewellery: focus === 'Rewards & Points' ? Math.max(base, 3.0) : base,
      fuel: 1.0,
      international: focus === 'Travel & Lounge' ? flights * 0.6 : base
    },
    memberships,
    allowances: [`Custom configured rates (${base}% base / ${flights}% travel / ${dining}% dining / ${shopping}% online)`],
    merchantBoosts: {},
    tip: `Configured as ${type} (${focus}). Update rates anytime if your bank runs seasonal bonus promos.`
  };
}
