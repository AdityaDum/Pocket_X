# Pocket Freind

An interactive credit card recommendation website & advisor bot that helps you choose **which credit card to use** for flights, restaurants, hotels, groceries, online shopping, utilities, fuel, and international spends — maximizing cashbacks, bonus points, golden/tier memberships, and allowances so you spend less of your own money.

## Features

- **Card Wallet Manager (`Name` + `Type` Input):**
  - Searchable catalog of popular **Amex, HDFC, Axis, SBI, ICICI, HSBC, and Chase** cards (Infinia, Diners Club Black, Regalia Gold, Millennia, Tata Neu Infinity, Amex Platinum Travel, Amex MRCC, Amex Gold Charge, Axis Atlas, Axis Ace, SBI Cashback, Amazon Pay ICICI, HSBC Live+, etc.).
  - Add **any custom card** with your own network (`Amex`, `Visa`, `Mastercard`, `Diners Club`, `RuPay`), cashback/reward rates, and golden memberships/allowances.
  - Persists your wallet locally in `localStorage`.
- **Pocket Freind Bot & Perks Comparison Engine:**
  - Ask in plain English (e.g., *"Paying ₹18,000 for IndiGo flights"* or *"I have HDFC Infinia and Amex MRCC, dinner ₹4,200"*) or use the structured Quick Check calculator.
  - Instantly ranks every card in your wallet, highlights **estimated ₹ savings & % return**, and summarizes **short perks of using the winning card over your other cards** (portal boosts like SmartBuy/Reward Multiplier, tier memberships, milestone allowances, and acceptance tips).

## Run Locally

Because Pocket Freind uses zero external build tools (pure HTML, CSS, and ES Modules), you can start it with any static file server:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Project Structure

- `index.html` — Main two-column workspace UI
- `styles.css` — Responsive dark fintech UI theme
- `src/cardsData.js` — Credit card catalog, preset wallets, and custom card builder
- `src/botEngine.js` — Natural-language spend/card parser and perks comparison engine
- `src/app.js` — Interactive UI state & DOM controller
- `tests/verify_engine.py` — Automated verification script for project structure and recommendation scenarios
