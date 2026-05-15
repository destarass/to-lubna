/* ============================================================
   index.js — Kawaii Lubna Site
   ============================================================ */

(function () {
  'use strict';

  // ── SPARKLE CURSOR TRAIL ──────────────────────────────────
  const sparkleCanvas = document.getElementById('sparkle-canvas');
  const sCtx = sparkleCanvas.getContext('2d');
  let sparkles = [];

  function resizeSparkleCanvas() {
    sparkleCanvas.width = window.innerWidth;
    sparkleCanvas.height = window.innerHeight;
  }
  resizeSparkleCanvas();
  window.addEventListener('resize', resizeSparkleCanvas);

  document.addEventListener('mousemove', (e) => {
    for (let i = 0; i < 3; i++) {
      sparkles.push({
        x: e.clientX + (Math.random() - 0.5) * 20,
        y: e.clientY + (Math.random() - 0.5) * 20,
        size: Math.random() * 4 + 2,
        life: 1,
        decay: Math.random() * 0.03 + 0.015,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5 - 0.5,
        color: ['#f48fb1', '#00BCD4', '#ce93d8', '#ffd54f', '#fff'][Math.floor(Math.random() * 5)]
      });
    }
  });

  function drawSparkles() {
    sCtx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= s.decay;
      if (s.life <= 0) { sparkles.splice(i, 1); continue; }
      sCtx.save();
      sCtx.globalAlpha = s.life;
      sCtx.fillStyle = s.color;
      sCtx.translate(s.x, s.y);
      // Draw a 4-point star
      sCtx.beginPath();
      const r = s.size * s.life;
      for (let p = 0; p < 4; p++) {
        const angle = (p * Math.PI) / 2;
        sCtx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
        const midAngle = angle + Math.PI / 4;
        sCtx.lineTo(Math.cos(midAngle) * r * 0.4, Math.sin(midAngle) * r * 0.4);
      }
      sCtx.closePath();
      sCtx.fill();
      sCtx.restore();
    }
    requestAnimationFrame(drawSparkles);
  }
  drawSparkles();

  // ── SAKURA PETALS ─────────────────────────────────────────
  const sakuraContainer = document.getElementById('sakura-container');
  function spawnSakura() {
    const petal = document.createElement('div');
    petal.className = 'sakura';
    petal.style.left = Math.random() * 100 + '%';
    petal.style.animationDuration = (Math.random() * 6 + 6) + 's';
    petal.style.animationDelay = (Math.random() * 4) + 's';
    petal.style.width = (Math.random() * 12 + 10) + 'px';
    petal.style.height = petal.style.width;
    petal.style.opacity = Math.random() * 0.4 + 0.3;
    sakuraContainer.appendChild(petal);
    petal.addEventListener('animationend', () => petal.remove());
  }
  // Initial batch
  for (let i = 0; i < 20; i++) setTimeout(() => spawnSakura(), i * 300);
  setInterval(spawnSakura, 800);

  // ── BACKGROUND PARTICLES (stars, hearts, bubbles) ─────────
  const bgParticles = document.getElementById('bg-particles');
  const particleSymbols = ['✦', '♡', '✧', '○', '♥', '☆', '❀'];
  const particleColors = ['#f48fb1', '#00BCD4', '#ce93d8', '#ffd54f', '#b2ebf2', '#f8bbd0'];

  function spawnBgParticle() {
    const el = document.createElement('span');
    el.className = 'bg-particle';
    el.textContent = particleSymbols[Math.floor(Math.random() * particleSymbols.length)];
    el.style.left = Math.random() * 100 + '%';
    el.style.color = particleColors[Math.floor(Math.random() * particleColors.length)];
    el.style.fontSize = (Math.random() * 14 + 8) + 'px';
    el.style.animationDuration = (Math.random() * 8 + 8) + 's';
    el.style.animationDelay = (Math.random() * 5) + 's';
    bgParticles.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
  for (let i = 0; i < 30; i++) setTimeout(() => spawnBgParticle(), i * 400);
  setInterval(spawnBgParticle, 600);

  // ── PAGE TRANSITION ───────────────────────────────────────
  const page1 = document.getElementById('page1');
  const page2 = document.getElementById('page2');
  const overlay = document.getElementById('heart-burst-overlay');
  const openBtn = document.getElementById('open-btn');

  openBtn.addEventListener('click', () => {
    // Show heart burst overlay
    overlay.classList.add('active');

    setTimeout(() => {
      // Switch pages
      page1.classList.remove('page--active');
      page1.style.display = 'none';

      page2.classList.add('page--active');
      page2.style.display = 'block';
      // Force reflow, then fade in
      void page2.offsetWidth;
      page2.style.opacity = '1';

      // Hide corner GIFs from page 1
      document.querySelectorAll('.corner-gif').forEach(g => g.style.display = 'none');

      // Fade out overlay
      setTimeout(() => {
        overlay.classList.remove('active');
      }, 600);

      // Scroll to top
      window.scrollTo(0, 0);

      // Trigger confetti
      launchConfetti();

      // Re-init Tenor embeds for page 2
      if (window.TENOR_EMBED && window.TENOR_EMBED.init) {
        window.TENOR_EMBED.init();
      }

    }, 1200);
  });

  // ── CONFETTI BURST (Page 2 load) ──────────────────────────
  const confettiCanvas = document.getElementById('confetti-canvas');
  const cCtx = confettiCanvas.getContext('2d');
  let confettiPieces = [];
  let confettiActive = false;

  function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  resizeConfetti();
  window.addEventListener('resize', resizeConfetti);

  function launchConfetti() {
    confettiPieces = [];
    const colors = ['#f48fb1', '#00BCD4', '#ce93d8', '#ffd54f', '#ff8a80', '#b2ebf2', '#fff', '#ea80fc'];
    const shapes = ['heart', 'rect', 'circle'];
    for (let i = 0; i < 200; i++) {
      confettiPieces.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 100,
        y: window.innerHeight / 2 + (Math.random() - 0.5) * 100,
        vx: (Math.random() - 0.5) * 16,
        vy: (Math.random() - 0.5) * 16 - 4,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        life: 1,
        decay: Math.random() * 0.008 + 0.004,
        gravity: 0.12
      });
    }
    confettiActive = true;
  }

  function drawConfetti() {
    if (!confettiActive) { requestAnimationFrame(drawConfetti); return; }
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    let alive = 0;
    for (const p of confettiPieces) {
      if (p.life <= 0) continue;
      alive++;
      p.x += p.vx;
      p.vy += p.gravity;
      p.y += p.vy;
      p.vx *= 0.98;
      p.rotation += p.rotSpeed;
      p.life -= p.decay;
      cCtx.save();
      cCtx.globalAlpha = Math.max(0, p.life);
      cCtx.translate(p.x, p.y);
      cCtx.rotate((p.rotation * Math.PI) / 180);
      cCtx.fillStyle = p.color;

      if (p.shape === 'heart') {
        drawHeart(cCtx, 0, 0, p.size);
      } else if (p.shape === 'circle') {
        cCtx.beginPath();
        cCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        cCtx.fill();
      } else {
        cCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      }
      cCtx.restore();
    }
    if (alive === 0) confettiActive = false;
    requestAnimationFrame(drawConfetti);
  }

  function drawHeart(ctx, x, y, size) {
    const s = size / 2;
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.4);
    ctx.bezierCurveTo(x, y - s * 0.4, x - s, y - s * 0.4, x - s, y + s * 0.1);
    ctx.bezierCurveTo(x - s, y + s * 0.6, x, y + s, x, y + s);
    ctx.bezierCurveTo(x, y + s, x + s, y + s * 0.6, x + s, y + s * 0.1);
    ctx.bezierCurveTo(x + s, y - s * 0.4, x, y - s * 0.4, x, y + s * 0.4);
    ctx.closePath();
    ctx.fill();
  }

  drawConfetti();

  // ── RISING HEARTS (closing section, Page 2) ───────────────
  const risingHeartsContainer = document.getElementById('rising-hearts');
  const heartEmojis = ['💗', '💙', '🩵', '💕', '🤍', '🩷'];

  function spawnRisingHeart() {
    if (!page2.classList.contains('page--active')) return;
    const heart = document.createElement('span');
    heart.className = 'rising-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 14 + 14) + 'px';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    heart.style.animationDelay = (Math.random() * 1) + 's';
    risingHeartsContainer.appendChild(heart);
    heart.addEventListener('animationend', () => heart.remove());
  }
  setInterval(spawnRisingHeart, 500);

  // ── SCROLL-BASED ANIMATIONS (cards & gif gallery pop-in on page 2) ──
  // We use IntersectionObserver for staggered reveal if user scrolls
  const observerOptions = { threshold: 0.15 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe gif cells for scroll-based pop
  document.querySelectorAll('.gif-cell').forEach((cell, i) => {
    cell.style.animationPlayState = 'paused';
    cell.style.setProperty('--gi', i);
    observer.observe(cell);
  });

  // ── PAGE LOAD FADE-IN ─────────────────────────────────────
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.8s ease';
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });

})();
