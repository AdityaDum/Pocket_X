import { initSharedNav } from './nav.js';
import { initWealthCanvas } from './welcomeCanvas.js';

initSharedNav();

const canvasApi = initWealthCanvas('wealthCanvas');

const toggleRainBtn = document.getElementById('toggleRainBtn');
const burstRainBtn = document.getElementById('burstRainBtn');

if (toggleRainBtn && canvasApi) {
  toggleRainBtn.addEventListener('click', () => {
    const isRunning = canvasApi.toggleRain();
    toggleRainBtn.textContent = isRunning ? 'Pause Rain' : 'Resume Rain';
  });
}

if (burstRainBtn && canvasApi) {
  burstRainBtn.addEventListener('click', () => {
    canvasApi.burstCenter();
  });
}

// Gentle parallax movement on symbolic background SVG layers (airplane, hotels, jewellery)
const heroSection = document.getElementById('welcomeHero');
const sceneLayers = document.querySelectorAll('[data-parallax]');

if (heroSection && sceneLayers.length > 0) {
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    sceneLayers.forEach((layer) => {
      const depth = parseFloat(layer.getAttribute('data-parallax')) || 12;
      layer.style.transform = `translate3d(${(-nx * depth).toFixed(1)}px, ${(-ny * depth).toFixed(1)}px, 0)`;
    });
  });
}
