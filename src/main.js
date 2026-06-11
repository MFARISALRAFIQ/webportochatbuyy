/* ==============================================
   Main Entry — Portfolio of M. Faris Al Rafiq
   ============================================== */

// ── Styles ──
import './styles/variables.css';
import './styles/base.css';
import './styles/animations.css';
import './styles/components.css';
import './styles/sections.css';
import './styles/responsive.css';

// ── Modules ──
import { initParticles } from './js/particles.js';
import { initAnimations } from './js/animations.js';
import { initNavigation } from './js/navigation.js';
import { initCursor } from './js/cursor.js';
import { initChatbot } from './js/chatbot.js';

/* ── Portfolio Data ── */

const SKILLS = [
  { name: 'HTML', level: 85, icon: 'code' },
  { name: 'CSS', level: 80, icon: 'palette' },
  { name: 'JavaScript', level: 75, icon: 'braces' },
  { name: 'Python', level: 70, icon: 'terminal' },
  { name: 'Java', level: 65, icon: 'coffee' },
  { name: 'C++', level: 60, icon: 'cpu' },
  { name: 'SQL', level: 70, icon: 'database' },
  { name: 'Git', level: 75, icon: 'git-branch' },
];

const PROJECTS = [
  {
    title: 'Portfolio Website',
    category: 'Web',
    description: 'Website portfolio personal dengan desain modern, animasi interaktif, dan AI chatbot terintegrasi.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Gemini AI'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Task Management App',
    category: 'Web',
    description: 'Aplikasi manajemen tugas dengan fitur drag-and-drop, kategori, dan deadline tracking.',
    tags: ['JavaScript', 'CSS', 'LocalStorage'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Data Visualization Dashboard',
    category: 'Data',
    description: 'Dashboard interaktif untuk visualisasi data akademik dengan grafik dan filter dinamis.',
    tags: ['Python', 'JavaScript', 'Chart.js'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Algorithm Visualizer',
    category: 'Education',
    description: 'Platform visual untuk memahami algoritma sorting dan searching secara interaktif.',
    tags: ['JavaScript', 'HTML Canvas', 'CSS'],
    github: '#',
    demo: '#',
  },
];

const EXPERIENCE = [
  {
    date: '2024 - Sekarang',
    title: 'Mahasiswa Ilmu Komputer',
    subtitle: 'Universitas Negeri Medan (UNIMED)',
    description: 'Menempuh pendidikan S1 Ilmu Komputer dengan fokus pada pengembangan perangkat lunak, algoritma, dan teknologi web.',
  },
  {
    date: '2023 - 2024',
    title: 'Self-Learning Developer',
    subtitle: 'Independent',
    description: 'Mempelajari web development, pemrograman, dan berbagai teknologi secara mandiri melalui proyek personal dan kursus online.',
  },
  {
    date: '2022 - 2023',
    title: 'Mulai Belajar Programming',
    subtitle: 'Awal Perjalanan',
    description: 'Memulai perjalanan di dunia programming dengan mempelajari dasar-dasar Python dan logika pemrograman.',
  },
];

/* ── SVG Icon Generator ── */
function getIcon(name) {
  const icons = {
    'code': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    'palette': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>',
    'braces': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"></path><path d="M16 3h1a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2 2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1"></path></svg>',
    'terminal': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>',
    'coffee': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2"></path><path d="M14 2v2"></path><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"></path><path d="M6 2v2"></path></svg>',
    'cpu': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M15 2v2"></path><path d="M15 20v2"></path><path d="M2 15h2"></path><path d="M2 9h2"></path><path d="M20 15h2"></path><path d="M20 9h2"></path><path d="M9 2v2"></path><path d="M9 20v2"></path></svg>',
    'database': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5V19A9 3 0 0 0 21 19V5"></path><path d="M3 12A9 3 0 0 0 21 12"></path></svg>',
    'git-branch': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path></svg>',
    'external-link': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>',
    'github': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>',
  };
  return icons[name] || icons['code'];
}

/* ── Render Skills ── */
function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  grid.innerHTML = SKILLS.map((skill, i) => `
    <div class="skill-card reveal-scale stagger-${(i % 8) + 1}">
      <div class="skill-icon">${getIcon(skill.icon)}</div>
      <div class="skill-name">${skill.name}</div>
      <div class="skill-level">
        <div class="skill-level-bar" data-level="${skill.level}"></div>
      </div>
      <div class="skill-level-text">${skill.level}%</div>
    </div>
  `).join('');
}

/* ── Render Projects ── */
function renderProjects() {
  const grid = document.getElementById('projects-grid');
  const filterContainer = document.getElementById('projects-filter');
  if (!grid) return;

  // Build filter buttons
  const categories = ['All', ...new Set(PROJECTS.map(p => p.category))];
  if (filterContainer) {
    filterContainer.innerHTML = categories.map(cat => `
      <button class="filter-btn ${cat === 'All' ? 'active' : ''}" data-filter="${cat}">${cat}</button>
    `).join('');

    filterContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;

      filterContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      const cards = grid.querySelectorAll('.project-card');

      cards.forEach(card => {
        if (filter === 'All' || card.dataset.category === filter) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.5s var(--ease-out) forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  // Render project cards
  grid.innerHTML = PROJECTS.map((project, i) => `
    <div class="project-card reveal-scale stagger-${(i % 4) + 1}" data-category="${project.category}">
      <div class="project-card-image">
        <span class="project-card-placeholder">${project.title.substring(0, 2).toUpperCase()}</span>
      </div>
      <div class="project-card-body">
        <div class="project-card-category">${project.category}</div>
        <h3 class="project-card-title">${project.title}</h3>
        <p class="project-card-desc">${project.description}</p>
        <div class="project-card-tags">
          ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
        </div>
        <div class="project-card-links">
          <a href="${project.github}" class="project-link" target="_blank" rel="noopener">
            ${getIcon('github')}
            <span>Code</span>
          </a>
          <a href="${project.demo}" class="project-link" target="_blank" rel="noopener">
            ${getIcon('external-link')}
            <span>Demo</span>
          </a>
        </div>
      </div>
    </div>
  `).join('');
}

/* ── Render Timeline ── */
function renderTimeline() {
  const container = document.getElementById('timeline');
  if (!container) return;

  container.innerHTML = EXPERIENCE.map((exp, i) => `
    <div class="timeline-item reveal stagger-${i + 1}">
      <div class="timeline-dot"></div>
      <div class="timeline-date">${exp.date}</div>
      <div class="timeline-card">
        <h3 class="timeline-title">${exp.title}</h3>
        <div class="timeline-subtitle">${exp.subtitle}</div>
        <p class="timeline-desc">${exp.description}</p>
      </div>
    </div>
  `).join('');
}

/* ── Contact Form (Demo) ── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn');
    const originalHtml = btn.innerHTML;

    btn.innerHTML = '<span>Terkirim!</span>';
    btn.style.background = '#22c55e';

    setTimeout(() => {
      btn.innerHTML = originalHtml;
      btn.style.background = '';
      form.reset();
    }, 2500);
  });
}

/* ── Initialize Everything ── */
document.addEventListener('DOMContentLoaded', () => {
  // Render dynamic content first
  renderSkills();
  renderProjects();
  renderTimeline();

  // Initialize modules
  initParticles();
  initNavigation();
  initCursor();
  initChatbot();
  initContactForm();

  // Init animations last (after DOM is populated)
  requestAnimationFrame(() => {
    initAnimations();
  });
});
