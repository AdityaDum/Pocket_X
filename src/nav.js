import { CARD_CATALOG, PRESET_WALLETS } from './cardsData.js';

export const WALLET_STORAGE_KEY = 'pocket_x_wallet_v1';

export function getStoredWallet() {
  try {
    const raw = localStorage.getItem(WALLET_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to starter wallet
  }
  const starter = (PRESET_WALLETS.starter || [])
    .map((id) => CARD_CATALOG.find((c) => c.id === id))
    .filter(Boolean)
    .map((c) => ({ ...c }));
  saveStoredWallet(starter);
  return starter;
}

export function saveStoredWallet(wallet) {
  try {
    localStorage.setItem(WALLET_STORAGE_KEY, JSON.stringify(wallet));
  } catch {
    // Ignore storage quota errors
  }
}

export function syncNavWalletCount() {
  const badge = document.getElementById('navWalletCount');
  if (!badge) return;
  const wallet = getStoredWallet();
  const count = wallet.length;
  badge.textContent = `${count} ${count === 1 ? 'card' : 'cards'} in wallet`;
}

export function initSharedNav() {
  syncNavWalletCount();
  window.addEventListener('storage', syncNavWalletCount);
}
