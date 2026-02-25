/* ============================================
   CYBERGUARD — Main JavaScript
   3D Lock, Scroll Reveals, Navigation
   ============================================ */

// ---- Interactive 3D Lock Background (Three.js-like with Canvas 2D) ----
class CyberLock {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.mouseX = 0;
    this.mouseY = 0;
    this.targetRotX = 0;
    this.targetRotY = 0;
    this.rotX = 0;
    this.rotY = 0;
    this.particles = [];
    this.lockParts = [];
    this.glowIntensity = 0;
    this.isHovering = false;
    this.time = 0;

    this.resize();
    this.initParticles();
    this.bindEvents();
    this.animate();
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
    this.centerX = this.width / 2;
    this.centerY = this.height / 2;
  }

  initParticles() {
    this.particles = [];
    const count = Math.min(80, Math.floor(this.width * this.height / 15000));
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.3 + 0.1,
        hue: Math.random() > 0.5 ? 190 : 270, // cyan or purple
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.initParticles();
    });

    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
      this.targetRotY = ((e.clientX - this.centerX) / this.centerX) * 0.4;
      this.targetRotX = ((e.clientY - this.centerY) / this.centerY) * 0.3;

      // Check if hovering near lock
      const dx = e.clientX - this.centerX;
      const dy = e.clientY - this.centerY;
      this.isHovering = Math.sqrt(dx * dx + dy * dy) < 200;
    });
  }

  project3D(x, y, z) {
    const perspective = 600;
    const cosX = Math.cos(this.rotX);
    const sinX = Math.sin(this.rotX);
    const cosY = Math.cos(this.rotY);
    const sinY = Math.sin(this.rotY);

    // Rotate Y
    let nx = x * cosY - z * sinY;
    let nz = x * sinY + z * cosY;
    // Rotate X
    let ny = y * cosX - nz * sinX;
    nz = y * sinX + nz * cosX;

    const scale = perspective / (perspective + nz + 300);
    return {
      x: this.centerX + nx * scale,
      y: this.centerY + ny * scale,
      scale: scale,
      z: nz
    };
  }

  drawLock() {
    const ctx = this.ctx;
    const pulse = Math.sin(this.time * 0.02) * 0.15 + 0.85;
    const glowAlpha = this.isHovering ? 0.5 : 0.25;

    // Lock body (rounded rectangle in 3D)
    const bodySize = 80;
    const bodyHeight = 90;
    const bodyVertices = [
      [-bodySize, -10, -30], [bodySize, -10, -30],
      [bodySize, bodyHeight, -30], [-bodySize, bodyHeight, -30],
      [-bodySize, -10, 30], [bodySize, -10, 30],
      [bodySize, bodyHeight, 30], [-bodySize, bodyHeight, 30],
    ];

    const projected = bodyVertices.map(v => this.project3D(v[0], v[1], v[2]));

    // Draw lock body faces
    // Front face
    ctx.beginPath();
    ctx.moveTo(projected[0].x, projected[0].y);
    ctx.lineTo(projected[1].x, projected[1].y);
    ctx.lineTo(projected[2].x, projected[2].y);
    ctx.lineTo(projected[3].x, projected[3].y);
    ctx.closePath();
    ctx.fillStyle = `rgba(0, 212, 255, ${0.08 * pulse})`;
    ctx.strokeStyle = `rgba(0, 212, 255, ${glowAlpha * pulse})`;
    ctx.lineWidth = 1.5;
    ctx.fill();
    ctx.stroke();

    // Right face
    ctx.beginPath();
    ctx.moveTo(projected[1].x, projected[1].y);
    ctx.lineTo(projected[5].x, projected[5].y);
    ctx.lineTo(projected[6].x, projected[6].y);
    ctx.lineTo(projected[2].x, projected[2].y);
    ctx.closePath();
    ctx.fillStyle = `rgba(0, 180, 230, ${0.05 * pulse})`;
    ctx.strokeStyle = `rgba(0, 212, 255, ${(glowAlpha - 0.1) * pulse})`;
    ctx.fill();
    ctx.stroke();

    // Top face
    ctx.beginPath();
    ctx.moveTo(projected[0].x, projected[0].y);
    ctx.lineTo(projected[1].x, projected[1].y);
    ctx.lineTo(projected[5].x, projected[5].y);
    ctx.lineTo(projected[4].x, projected[4].y);
    ctx.closePath();
    ctx.fillStyle = `rgba(0, 230, 255, ${0.06 * pulse})`;
    ctx.strokeStyle = `rgba(0, 212, 255, ${(glowAlpha - 0.05) * pulse})`;
    ctx.fill();
    ctx.stroke();

    // Shackle (U shape on top)
    const shacklePoints = [];
    const shackleRadius = 50;
    for (let a = 0; a <= Math.PI; a += 0.1) {
      const sx = Math.cos(a) * shackleRadius;
      const sy = -Math.sin(a) * shackleRadius - 10;
      shacklePoints.push(this.project3D(sx, sy, 0));
    }

    // Outer shackle
    ctx.beginPath();
    shacklePoints.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.strokeStyle = `rgba(0, 212, 255, ${glowAlpha * pulse})`;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Inner shackle (glow effect)
    ctx.beginPath();
    shacklePoints.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.strokeStyle = `rgba(0, 212, 255, ${0.1 * pulse})`;
    ctx.lineWidth = 16;
    ctx.stroke();

    // Keyhole
    const keyholeCenter = this.project3D(0, 40, -30);
    
    // Keyhole circle
    ctx.beginPath();
    ctx.arc(keyholeCenter.x, keyholeCenter.y, 12 * keyholeCenter.scale, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 230, 118, ${0.3 * pulse})`;
    ctx.fill();
    ctx.strokeStyle = `rgba(0, 230, 118, ${0.6 * pulse})`;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Keyhole glow
    ctx.beginPath();
    ctx.arc(keyholeCenter.x, keyholeCenter.y, 20 * keyholeCenter.scale, 0, Math.PI * 2);
    const keyholeGlow = ctx.createRadialGradient(
      keyholeCenter.x, keyholeCenter.y, 0,
      keyholeCenter.x, keyholeCenter.y, 20 * keyholeCenter.scale
    );
    keyholeGlow.addColorStop(0, `rgba(0, 230, 118, ${0.2 * pulse})`);
    keyholeGlow.addColorStop(1, 'rgba(0, 230, 118, 0)');
    ctx.fillStyle = keyholeGlow;
    ctx.fill();

    // Keyhole slot
    const slotTop = this.project3D(0, 48, -30);
    const slotBottom = this.project3D(0, 65, -30);
    ctx.beginPath();
    ctx.moveTo(slotTop.x - 4 * slotTop.scale, slotTop.y);
    ctx.lineTo(slotTop.x + 4 * slotTop.scale, slotTop.y);
    ctx.lineTo(slotBottom.x + 3 * slotBottom.scale, slotBottom.y);
    ctx.lineTo(slotBottom.x - 3 * slotBottom.scale, slotBottom.y);
    ctx.closePath();
    ctx.fillStyle = `rgba(0, 230, 118, ${0.3 * pulse})`;
    ctx.fill();

    // Overall glow behind lock
    if (this.isHovering) {
      ctx.beginPath();
      ctx.arc(this.centerX, this.centerY + 30, 130, 0, Math.PI * 2);
      const lockGlow = ctx.createRadialGradient(
        this.centerX, this.centerY + 30, 20,
        this.centerX, this.centerY + 30, 130
      );
      lockGlow.addColorStop(0, 'rgba(0, 212, 255, 0.06)');
      lockGlow.addColorStop(0.5, 'rgba(0, 212, 255, 0.02)');
      lockGlow.addColorStop(1, 'rgba(0, 212, 255, 0)');
      ctx.fillStyle = lockGlow;
      ctx.fill();
    }

    // Circuit lines emanating from lock
    this.drawCircuits(ctx, pulse);
  }

  drawCircuits(ctx, pulse) {
    const circuits = [
      { start: [80, 40], points: [[120, 40], [120, 80], [180, 80]], color: 'cyan' },
      { start: [-80, 40], points: [[-120, 40], [-120, 20], [-200, 20]], color: 'purple' },
      { start: [0, 90], points: [[0, 130], [60, 130], [60, 170]], color: 'cyan' },
      { start: [80, 0], points: [[140, 0], [140, -40], [200, -40]], color: 'green' },
      { start: [-80, 0], points: [[-160, 0], [-160, -50]], color: 'purple' },
      { start: [0, -60], points: [[0, -100], [-50, -100], [-50, -140]], color: 'cyan' },
    ];

    circuits.forEach(circuit => {
      const startP = this.project3D(circuit.start[0], circuit.start[1], 0);
      ctx.beginPath();
      ctx.moveTo(startP.x, startP.y);
      
      circuit.points.forEach(pt => {
        const p = this.project3D(pt[0], pt[1], 0);
        ctx.lineTo(p.x, p.y);
      });

      const colors = {
        cyan: `rgba(0, 212, 255, ${0.15 * pulse})`,
        purple: `rgba(179, 136, 255, ${0.12 * pulse})`,
        green: `rgba(0, 230, 118, ${0.12 * pulse})`,
      };

      ctx.strokeStyle = colors[circuit.color];
      ctx.lineWidth = 1;
      ctx.stroke();

      // Node dots at endpoints
      const lastPt = circuit.points[circuit.points.length - 1];
      const endP = this.project3D(lastPt[0], lastPt[1], 0);
      ctx.beginPath();
      ctx.arc(endP.x, endP.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = colors[circuit.color];
      ctx.fill();
    });
  }

  drawParticles() {
    const ctx = this.ctx;

    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = this.width;
      if (p.x > this.width) p.x = 0;
      if (p.y < 0) p.y = this.height;
      if (p.y > this.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, ${p.opacity})`;
      ctx.fill();
    });

    // Draw connections between nearby particles
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(this.particles[i].x, this.particles[i].y);
          ctx.lineTo(this.particles[j].x, this.particles[j].y);
          ctx.strokeStyle = `rgba(0, 212, 255, ${(1 - dist / 150) * 0.08})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.time++;

    // Smooth rotation towards target
    this.rotX += (this.targetRotX - this.rotX) * 0.05;
    this.rotY += (this.targetRotY - this.rotY) * 0.05;

    // Auto-rotate slightly when not hovering
    if (!this.isHovering) {
      this.targetRotY = Math.sin(this.time * 0.005) * 0.2;
      this.targetRotX = Math.cos(this.time * 0.003) * 0.1;
    }

    this.drawParticles();
    this.drawLock();

    requestAnimationFrame(() => this.animate());
  }
}

// ---- Initialize 3D Lock ----
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('lock-canvas');
  if (canvas) {
    new CyberLock(canvas);
  }

  // ---- Mobile Hamburger ----
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // ---- Navbar Scroll ----
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // ---- Active Nav Link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- Scroll Reveal ----
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ---- Animated Counters ----
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const duration = 2000;
        const start = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
          const current = Math.floor(eased * target);
          el.textContent = prefix + current.toLocaleString() + suffix;

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            el.textContent = prefix + target.toLocaleString() + suffix;
          }
        }

        requestAnimationFrame(updateCounter);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  // ---- Accordion ----
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const body = item.querySelector('.accordion-body');
      const inner = body.querySelector('.accordion-body-inner');

      if (item.classList.contains('open')) {
        body.style.maxHeight = '0px';
        item.classList.remove('open');
      } else {
        // Close others in same group
        const parent = item.closest('.accordion-grid');
        if (parent) {
          parent.querySelectorAll('.accordion-item.open').forEach(openItem => {
            openItem.querySelector('.accordion-body').style.maxHeight = '0px';
            openItem.classList.remove('open');
          });
        }
        body.style.maxHeight = inner.scrollHeight + 'px';
        item.classList.add('open');
      }
    });
  });

  // ---- Checklist Items ----
  const checklistItems = document.querySelectorAll('.checklist-item');
  const progressFill = document.querySelector('.progress-fill');
  const progressText = document.querySelector('.progress-text');

  function updateProgress() {
    if (!progressFill || !progressText) return;
    const total = checklistItems.length;
    const checked = document.querySelectorAll('.checklist-item.checked').length;
    const pct = Math.round((checked / total) * 100);
    progressFill.style.width = pct + '%';
    progressText.textContent = `${checked}/${total} completed (${pct}%)`;
  }

  checklistItems.forEach(item => {
    item.addEventListener('click', () => {
      item.classList.toggle('checked');
      const box = item.querySelector('.check-box');
      box.textContent = item.classList.contains('checked') ? '✓' : '';
      updateProgress();
    });
  });
});
