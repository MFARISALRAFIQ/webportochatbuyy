/* ==============================================
   Interactive Particle System (Canvas API)
   ============================================== */

export function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  let mouse = { x: -1000, y: -1000 };
  let animFrame;

  const CONFIG = {
    count: 80,
    maxSize: 2.5,
    minSize: 0.5,
    speed: 0.3,
    connectionDistance: 140,
    mouseRadius: 180,
    mouseForce: 0.02,
    colors: [
      'rgba(139, 92, 246, ',   // violet
      'rgba(167, 139, 250, ',  // violet-light
      'rgba(226, 232, 240, ',  // silver
    ]
  };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticle() {
    const colorBase = CONFIG.colors[Math.floor(Math.random() * CONFIG.colors.length)];
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * CONFIG.speed,
      vy: (Math.random() - 0.5) * CONFIG.speed,
      size: CONFIG.minSize + Math.random() * (CONFIG.maxSize - CONFIG.minSize),
      color: colorBase,
      opacity: 0.3 + Math.random() * 0.5,
    };
  }

  function init() {
    resize();
    particles = [];

    // Scale particle count based on screen size
    const scale = Math.min(1, (width * height) / (1920 * 1080));
    const count = Math.floor(CONFIG.count * scale);

    for (let i = 0; i < count; i++) {
      particles.push(createParticle());
    }
  }

  function drawParticle(p) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color + p.opacity + ')';
    ctx.fill();
  }

  function drawConnection(a, b, dist) {
    const opacity = (1 - dist / CONFIG.connectionDistance) * 0.15;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`;
    ctx.lineWidth = 0.5;
    ctx.stroke();
  }

  function update() {
    for (const p of particles) {
      // Mouse interaction
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < CONFIG.mouseRadius) {
        const force = (CONFIG.mouseRadius - dist) / CONFIG.mouseRadius * CONFIG.mouseForce;
        p.vx -= dx * force;
        p.vy -= dy * force;
      }

      // Apply velocity with damping
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.99;
      p.vy *= 0.99;

      // Wrap around edges
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONFIG.connectionDistance) {
          drawConnection(particles[i], particles[j], dist);
        }
      }
    }

    // Draw mouse connections
    for (const p of particles) {
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < CONFIG.mouseRadius) {
        const opacity = (1 - dist / CONFIG.mouseRadius) * 0.25;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(167, 139, 250, ${opacity})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }

    // Draw particles
    for (const p of particles) {
      drawParticle(p);
    }
  }

  function animate() {
    update();
    draw();
    animFrame = requestAnimationFrame(animate);
  }

  // Event listeners
  window.addEventListener('resize', () => {
    resize();
  });

  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  document.addEventListener('mouseleave', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  // Reduce particles on mobile for performance
  if ('ontouchstart' in window) {
    CONFIG.count = 35;
    CONFIG.connectionDistance = 100;
  }

  init();
  animate();
}
