/* ==============================================
   Custom Cursor — Glow Effect
   ============================================== */

export function initCursor() {
  // Skip on touch devices
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

  const glow = document.getElementById('cursor-glow');
  const dot = document.getElementById('cursor-dot');

  if (!glow || !dot) return;

  let mouseX = -100;
  let mouseY = -100;
  let glowX = -100;
  let glowY = -100;
  let dotX = -100;
  let dotY = -100;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth follow with lerp
  function animate() {
    // Glow follows slowly
    glowX += (mouseX - glowX) * 0.06;
    glowY += (mouseY - glowY) * 0.06;
    glow.style.left = glowX + 'px';
    glow.style.top = glowY + 'px';

    // Dot follows quickly
    dotX += (mouseX - dotX) * 0.2;
    dotY += (mouseY - dotY) * 0.2;
    dot.style.left = dotX + 'px';
    dot.style.top = dotY + 'px';

    requestAnimationFrame(animate);
  }

  animate();

  // Hover states for interactive elements
  const interactives = document.querySelectorAll('a, button, .btn, .skill-card, .project-card, .contact-link, .filter-btn, .quick-reply, input, textarea');

  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.classList.add('hovering');
    });
    el.addEventListener('mouseleave', () => {
      dot.classList.remove('hovering');
    });
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
    dot.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    glow.style.opacity = '0.5';
    dot.style.opacity = '1';
  });
}
