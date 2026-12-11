/**
 * Interactive raining & movable coins, dollar bills, and currency notes canvas.
 * Supports cursor repulsion/swirl, click bursts, and drag flinging.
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
  const MAX_PARTICLES = 62;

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
    let kind = 'coin';
    if (roll > 0.45 && roll <= 0.74) kind = 'dollar';
    else if (roll > 0.74) kind = 'rupeeNote';

    const scale = 0.78 + Math.random() * 0.55;
    return {
      kind,
      x: customX !== null ? customX : Math.random() * Math.max(width, 320),
      y: customY !== null ? customY : spawnAtTop ? -40 - Math.random() * 140 : Math.random() * Math.max(height, 400),
      vx: burst ? (Math.random() - 0.5) * 9 : (Math.random() - 0.5) * 0.7,
      vy: burst ? -2 - Math.random() * 6 : 0.9 + Math.random() * 1.45,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.045,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.02 + Math.random() * 0.02,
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
      if (particles.length >= MAX_PARTICLES + 18) particles.shift();
      particles.push(createParticle(false, x, y, true));
    }
  }

  function drawCoin(p) {
    const r = 13 * p.scale;
    const squeeze = 0.45 + 0.55 * Math.abs(Math.cos(p.flipPhase));

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle * 0.25);
    ctx.scale(squeeze, 1);

    const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
    grad.addColorStop(0, '#fef08a');
    grad.addColorStop(0.55, '#f59e0b');
    grad.addColorStop(1, '#b45309');

    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'rgba(254, 249, 195, 0.75)';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.45)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#78350f';
    ctx.font = `800 ${Math.round(12 * p.scale)}px Space Grotesk, Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$', 0, 0.5);

    ctx.restore();
  }

  function drawBanknote(p, isDollar) {
    const w = 38 * p.scale;
    const h = 19 * p.scale;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.scale(1, 0.72 + 0.28 * Math.sin(p.flipPhase));

    const grad = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    if (isDollar) {
      grad.addColorStop(0, '#10b981');
      grad.addColorStop(0.5, '#059669');
      grad.addColorStop(1, '#047857');
    } else {
      grad.addColorStop(0, '#6366f1');
      grad.addColorStop(0.5, '#0d9488');
      grad.addColorStop(1, '#0f766e');
    }

    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, 3);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = isDollar ? 'rgba(167, 243, 208, 0.75)' : 'rgba(199, 210, 254, 0.75)';
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 0.8;
    ctx.strokeRect(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6);

    ctx.fillStyle = '#ecfdf5';
    ctx.font = `700 ${Math.round(10 * p.scale)}px Space Grotesk, Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(isDollar ? '$100' : '₹500', 0, 0.5);

    ctx.restore();
  }

  function updateAndDraw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      if (running) {
        p.swayPhase += p.swaySpeed;
        p.flipPhase += 0.04;
        p.angle += p.spin;

        // Gravity & gentle wind flutter
        p.vy = Math.min(p.vy + 0.025, 3.1);
        p.vx *= 0.985;
        p.x += p.vx + Math.sin(p.swayPhase) * (p.kind === 'coin' ? 0.35 : 0.85);
        p.y += p.vy;
      }

      // Movable pointer interaction (works even when rain is paused!)
      if (pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const radius = pointer.down ? 145 : 105;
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

      // Wrap horizontally or recycle at bottom
      if (p.x < -50) p.x = width + 40;
      if (p.x > width + 50) p.x = -40;
      if (p.y > height + 50) {
        if (particles.length > 42) {
          particles.splice(i, 1);
          continue;
        }
        Object.assign(p, createParticle(true));
      }

      if (p.kind === 'coin') drawCoin(p);
      else drawBanknote(p, p.kind === 'dollar');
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
    // Do not hijack clicks on buttons or links
    if (e.target.closest('a, button, input, select')) return;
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
