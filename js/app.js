/* ===== StudyBuddy AI - Shared JS ===== */

/* Theme toggle */
(function () {
  const saved = localStorage.getItem('sb-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  window.toggleTheme = () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', cur);
    localStorage.setItem('sb-theme', cur);
    updateThemeIcon();
  };
  window.updateThemeIcon = () => {
    document.querySelectorAll('[data-theme-icon]').forEach(el => {
      const cur = document.documentElement.getAttribute('data-theme');
      el.innerHTML = cur === 'dark'
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    });
  };
})();

/* Reveal on scroll */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
function bindReveal() {
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* Toast */
function toast(message, kind = 'success') {
  let wrap = document.querySelector('.toast-wrap');
  if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span class="dot" style="background:${kind==='error'?'#f87171':kind==='warn'?'#fbbf24':'#34d399'}"></span><span>${message}</span>`;
  wrap.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateY(8px)'; t.style.transition = 'all .3s'; }, 2400);
  setTimeout(() => t.remove(), 2900);
}

/* Number count up */
function countUp(el, target, dur = 1400) {
  const start = performance.now();
  const begin = 0;
  function tick(now) {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = Math.floor(begin + (target - begin) * eased);
    el.textContent = val.toLocaleString() + (el.dataset.suffix || '');
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* Navbar template */
function renderNav(active = '') {
  const links = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'dashboard.html', label: 'Dashboard', key: 'dashboard' },
    { href: 'explainer.html', label: 'Explainer', key: 'explainer' },
    { href: 'summarizer.html', label: 'Summarizer', key: 'summarizer' },
    { href: 'quiz.html', label: 'Quiz', key: 'quiz' },
    { href: 'flashcards.html', label: 'Flashcards', key: 'flashcards' },
    { href: 'chat.html', label: 'AI Tutor', key: 'chat' },
    { href: 'planner.html', label: 'Planner', key: 'planner' },
  ];
  return `
  <nav class="navbar">
    <div class="container nav-wrap">
      <a class="brand" href="index.html">
        <span class="brand-mark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
          </svg>
        </span>
        StudyBuddy <span class="grad-text">AI</span>
      </a>
      <div class="nav-links" id="navLinks">
        ${links.map(l => `<a href="${l.href}" class="${active===l.key?'active':''}">${l.label}</a>`).join('')}
      </div>
      <div class="nav-cta">
        <div class="notif-wrap">
          <button class="icon-btn" onclick="toggleNotif()" aria-label="Notifications">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            <span class="notif-dot"></span>
          </button>
          <div class="notif-pop" id="notifPop">
            <h4 style="margin-bottom:10px;font-size:.95rem;">Notifications</h4>
            <div class="notif-item"><div class="ai"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4"/></svg></div><div class="body"><p>Quiz "ML Basics" completed</p><small>2 min ago</small></div></div>
            <div class="notif-item"><div class="ai"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M2 12h20"/></svg></div><div class="body"><p>New flashcards available for DBMS</p><small>1 hr ago</small></div></div>
            <div class="notif-item"><div class="ai"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg></div><div class="body"><p>Daily streak: 7 days strong!</p><small>Today</small></div></div>
          </div>
        </div>
        <button class="icon-btn" onclick="toggleTheme()" aria-label="Theme">
          <span data-theme-icon></span>
        </button>
        <a href="login.html" class="btn btn-primary btn-sm" style="display:flex">Login</a>
        <button class="icon-btn hamburger" onclick="document.getElementById('navLinks').classList.toggle('open')" aria-label="Menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
      </div>
    </div>
  </nav>`;
}

function toggleNotif() {
  document.getElementById('notifPop').classList.toggle('open');
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('.notif-wrap')) document.getElementById('notifPop')?.classList.remove('open');
});

/* Footer template */
function renderFooter() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand" href="index.html">
            <span class="brand-mark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
            </span>
            StudyBuddy <span class="grad-text">AI</span>
          </a>
          <p class="muted" style="margin-top:14px; max-width: 320px; font-size:.92rem;">
            An AI-powered learning companion built to help students learn smarter, retain more, and ace every exam.
          </p>
        </div>
        <div>
          <h4>Product</h4>
          <ul>
            <li><a href="explainer.html">Concept Explainer</a></li>
            <li><a href="summarizer.html">Notes Summarizer</a></li>
            <li><a href="quiz.html">Quiz Generator</a></li>
            <li><a href="flashcards.html">Flashcards</a></li>
          </ul>
        </div>
        <div>
          <h4>Tools</h4>
          <ul>
            <li><a href="chat.html">AI Tutor</a></li>
            <li><a href="planner.html">Study Planner</a></li>
            <li><a href="revision.html">Revision Assistant</a></li>
            <li><a href="dashboard.html">Dashboard</a></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Privacy</a></li>
            <li><a href="#">Terms</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 StudyBuddy AI · Built for curious learners</span>
        <span>Made with care, for students worldwide</span>
      </div>
    </div>
  </footer>`;
}

/* Insert nav/footer when called */
function mountChrome(activeKey = '') {
  const navMount = document.getElementById('navMount');
  const footMount = document.getElementById('footMount');
  if (navMount) navMount.innerHTML = renderNav(activeKey);
  if (footMount) footMount.innerHTML = renderFooter();
  updateThemeIcon();
  bindReveal();
}

/* Sidebar (dashboard pages) */
function renderSidebar(active = '') {
  const groups = [
    { title: 'Overview', items: [
      { href: 'dashboard.html', label: 'Dashboard', key: 'dashboard', icon: 'M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z' },
    ]},
    { title: 'AI Tools', items: [
      { href: 'explainer.html', label: 'Concept Explainer', key: 'explainer', icon: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 14v.01M12 6v6' },
      { href: 'summarizer.html', label: 'Notes Summarizer', key: 'summarizer', icon: 'M9 11h6M9 15h6M5 21h14a2 2 0 0 0 2-2V7l-5-5H5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2z' },
      { href: 'quiz.html', label: 'Quiz Generator', key: 'quiz', icon: 'M9 11l3 3 8-8M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11' },
      { href: 'flashcards.html', label: 'Flashcards', key: 'flashcards', icon: 'M4 6h16v12H4z M4 10h16' },
      { href: 'chat.html', label: 'AI Tutor', key: 'chat', icon: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z' },
    ]},
    { title: 'Study', items: [
      { href: 'planner.html', label: 'Study Planner', key: 'planner', icon: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z' },
      { href: 'revision.html', label: 'Revision', key: 'revision', icon: 'M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15' },
    ]},
    { title: 'Account', items: [
      { href: 'settings.html', label: 'Settings', key: 'settings', icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z' },
    ]},
  ];
  return groups.map(g => `
    <h5>${g.title}</h5>
    ${g.items.map(i => `
      <a href="${i.href}" class="sidebar-link ${active===i.key?'active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${i.icon}"/></svg>
        <span>${i.label}</span>
      </a>
    `).join('')}
  `).join('');
}

function mountSidebar(key) {
  const el = document.getElementById('sidebarMount');
  if (el) el.innerHTML = renderSidebar(key);
}
