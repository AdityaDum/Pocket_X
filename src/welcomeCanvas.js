/**
 * Interactive raining & movable realistic coins and currency notes canvas.
 * Features brushed metallic coin shading, reeded edges, specular glint,
 * banknote security stripes, and cursor/touch repulsion + click bursts.
 */
export function initWealthCanvas(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return null;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  let width = 0;
  let height = 0;
  let running = true;
  let rafId = null;

  const pointer = {
    x: -9999,
    y: -9999,
    vx: 0,
    vy: 0,
    active: false,
    down: false
  };

  const particles = [];
  const MAX_PARTICLES = 60;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticle(spawnAtTop = false, customX = null, customY = null, burst = false) {
    const roll = Math.random();
    let kind = 'goldCoin';
    if (roll > 0.36 && roll <= 0.52) kind = 'silverCoin';
    else if (roll > 0.52 && roll <= 0.77) kind = 'dollar';
    else if (roll > 0.77) kind = 'rupeeNote';

    const scale = 0.8 + Math.random() * 0.52;
    return {
      kind,
      x: customX !== null ? customX : Math.random() * Math.max(width, 320),
      y: customY !== null ? customY : spawnAtTop ? -50 - Math.random() * 140 : Math.random() * Math.max(height, 400),
      vx: burst ? (Math.random() - 0.5) * 9 : (Math.random() - 0.5) * 0.65,
      vy: burst ? -2.2 - Math.random() * 5.8 : 0.95 + Math.random() * 1.45,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.04,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.018 + Math.random() * 0.02,
      scale,
      flipPhase: Math.random() * Math.PI * 2
    };
  }

  function seedParticles() {
    particles.length = 0;
    for (let i = 0; i < 42; i++) {
      particles.push(createParticle(false));
    }
  }

  function spawnBurst(x, y, count = 12) {
    for (let i = 0; i < count; i++) {
      if (particles.length >= MAX_PARTICLES + 16) particles.shift();
      particles.push(createParticle(false, x, y, true));
    }
  }

  function drawRealisticCoin(p, isGold) {
    const r = 14.5 * p.scale;
    const squeeze = 0.36 + 0.64 * Math.abs(Math.cos(p.flipPhase));
    const edgeOffset = (1 - squeeze) * 4.5 * p.scale;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle * 0.22);

    // Subtle drop shadow
    ctx.beginPath();
    ctx.ellipse(2, 4, r * squeeze, r, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(2, 6, 23, 0.35)';
    ctx.fill();

    // 3D Coin rim thickness (milled edge)
    if (edgeOffset > 0.4) {
      ctx.beginPath();
      ctx.ellipse(edgeOffset, 0, r * squeeze, r, 0, 0, Math.PI * 2);
      ctx.fillStyle = isGold ? '#92400e' : '#475569';
      ctx.fill();
    }

    ctx.scale(squeeze, 1);

    // Metallic face gradient
    const faceGrad = ctx.createLinearGradient(-r, -r, r, r);
    if (isGold) {
      faceGrad.addColorStop(0, '#fef9c3');
      faceGrad.addColorStop(0.28, '#fbbf24');
      faceGrad.addColorStop(0.65, '#d97706');
      faceGrad.addColorStop(1, '#78350f');
    } else {
      faceGrad.addColorStop(0, '#f8fafc');
      faceGrad.addColorStop(0.32, '#cbd5e1');
      faceGrad.addColorStop(0.7, '#94a3b8');
      faceGrad.addColorStop(1, '#475569');
    }

    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = faceGrad;
    ctx.fill();

    // Outer reeded rim
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = isGold ? 'rgba(254, 249, 195, 0.85)' : 'rgba(248, 250, 252, 0.85)';
    ctx.stroke();

    // Inner embossed ring
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.74, 0, Math.PI * 2);
    ctx.strokeStyle = isGold ? 'rgba(120, 53, 15, 0.55)' : 'rgba(51, 65, 85, 0.55)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Specular light sheen
    const glintX = Math.sin(p.flipPhase) * r * 0.4;
    const sheen = ctx.createLinearGradient(glintX - 6, -r, glintX + 6, r);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.5, 'rgba(255,255,255,0.42)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
    ctx.fillStyle = sheen;
    ctx.fill();

    // Currency symbol
    ctx.fillStyle = isGold ? '#78350f' : '#1e293b';
    ctx.font = `800 ${Math.round(13 * p.scale)}px Space Grotesk, Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(isGold ? '$' : '₹', 0, 0.8);

    ctx.restore();
  }

  function drawRealisticBanknote(p, isDollar) {
    const w = 46 * p.scale;
    const h = 21 * p.scale;
    const curlY = 0.65 + 0.35 * Math.sin(p.flipPhase);

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.scale(1, curlY);

    // Drop shadow
    ctx.fillStyle = 'rgba(2, 6, 23, 0.32)';
    ctx.beginPath();
    ctx.roundRect(-w / 2 + 2, -h / 2 + 3, w, h, 3);
    ctx.fill();

    // Authentic paper base gradient
    const noteGrad = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    if (isDollar) {
      noteGrad.addColorStop(0, '#d1fae5');
      noteGrad.addColorStop(0.22, '#34d399');
      noteGrad.addColorStop(0.65, '#059669');
      noteGrad.addColorStop(1, '#064e3b');
    } else {
      noteGrad.addColorStop(0, '#e0e7ff');
      noteGrad.addColorStop(0.25, '#818cf8');
      noteGrad.addColorStop(0.65, '#0d9488');
      noteGrad.addColorStop(1, '#115e59');
    }

    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, 3);
    ctx.fillStyle = noteGrad;
    ctx.fill();

    // Intricate inner border frame
    ctx.strokeStyle = isDollar ? 'rgba(6, 78, 59, 0.7)' : 'rgba(30, 27, 75, 0.55)';
    ctx.lineWidth = 1;
    ctx.strokeRect(-w / 2 + 2.5, -h / 2 + 2.5, w - 5, h - 5);

    // Holographic security ribbon
    ctx.fillStyle = isDollar ? 'rgba(167, 243, 208, 0.45)' : 'rgba(253, 230, 138, 0.5)';
    ctx.fillRect(w * 0.14, -h / 2 + 2, 3.2 * p.scale, h - 4);

    // Center portrait medallion oval
    ctx.beginPath();
    ctx.ellipse(-w * 0.04, 0, h * 0.3, h * 0.36, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Corner denominations
    ctx.fillStyle = '#062019';
    ctx.font = `800 ${Math.round(7.5 * p.scale)}px Space Grotesk, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(isDollar ? '100' : '500', -w / 2 + 4, -h / 2 + 3.5);

    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText(isDollar ? '$100' : '₹500', w / 2 - 4, h / 2 - 3);

    // Center watermark emblem
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = `800 ${Math.round(9.5 * p.scale)}px Space Grotesk, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(isDollar ? '$' : '₹', -w * 0.04, 0.5);

    ctx.restore();
  }

  function updateAndDraw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      if (running) {
        p.swayPhase += p.swaySpeed;
        p.flipPhase += 0.042;
        p.angle += p.spin;

        p.vy = Math.min(p.vy + 0.025, 3.0);
        p.vx *= 0.985;
        p.x += p.vx + Math.sin(p.swayPhase) * (p.kind.includes('Coin') ? 0.32 : 0.85);
        p.y += p.vy;
      }

      if (pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const radius = pointer.down ? 145 : 110;
        if (dist < radius && dist > 0.1) {
          const force = (1 - dist / radius) * (pointer.down ? 2.4 : 1.15);
          p.vx += (dx / dist) * force + pointer.vx * 0.08;
          p.vy += (dy / dist) * force + pointer.vy * 0.08;
          p.spin += (Math.random() - 0.5) * 0.03;
          if (!running) {
            p.x += p.vx * 0.6;
            p.y += p.vy * 0.6;
          }
        }
      }

      if (p.x < -55) p.x = width + 45;
      if (p.x > width + 55) p.x = -45;
      if (p.y > height + 55) {
        if (particles.length > 42) {
          particles.splice(i, 1);
          continue;
        }
        Object.assign(p, createParticle(true));
      }

      if (p.kind === 'goldCoin') drawRealisticCoin(p, true);
      else if (p.kind === 'silverCoin') drawRealisticCoin(p, false);
      else drawRealisticBanknote(p, p.kind === 'dollar');
    }

    pointer.vx *= 0.8;
    pointer.vy *= 0.8;
    rafId = requestAnimationFrame(updateAndDraw);
  }

  function updatePointer(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const nx = clientX - rect.left;
    const ny = clientY - rect.top;
    pointer.vx = nx - pointer.x;
    pointer.vy = ny - pointer.y;
    pointer.x = nx;
    pointer.y = ny;
    pointer.active = true;
  }

  const host = canvas.parentElement;
  host.addEventListener('mousemove', (e) => updatePointer(e.clientX, e.clientY));
  host.addEventListener('mouseleave', () => {
    pointer.active = false;
    pointer.down = false;
  });
  host.addEventListener('mousedown', (e) => {
    if (e.target.closest('a, button, input, select, summary')) return;
    pointer.down = true;
    updatePointer(e.clientX, e.clientY);
    spawnBurst(pointer.x, pointer.y, 10);
  });
  window.addEventListener('mouseup', () => {
    pointer.down = false;
  });
  host.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: true }
  );

  resize();
  seedParticles();
  window.addEventListener('resize', resize);
  rafId = requestAnimationFrame(updateAndDraw);

  return {
    toggleRain() {
      running = !running;
      return running;
    },
    burstCenter() {
      spawnBurst(width * 0.5, height * 0.35, 16);
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    }
  };
}
