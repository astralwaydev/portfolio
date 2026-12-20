(() => {
  'use strict';

  const doc = document;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  const yearEl = doc.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Header shadow on scroll ---------- */
  const header = doc.querySelector('.site-header');
  const updateHeader = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ---------- Mobile navigation ---------- */
  const toggle = doc.querySelector('.nav-toggle');
  const nav = doc.getElementById('primary-nav');
  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    doc.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 820) setOpen(false);
    });
  }

  /* ---------- Hero role rotator ---------- */
  const roles = ['Software Developer', 'Web & App Developer', 'UI/UX Designer', 'Cybersecurity Enthusiast'];
  const rotator = doc.getElementById('role-rotator');
  if (rotator && !reduceMotion) {
    let index = 0;
    window.setInterval(() => {
      rotator.classList.add('swap');
      window.setTimeout(() => {
        index = (index + 1) % roles.length;
        rotator.textContent = roles[index];
        rotator.classList.remove('swap');
      }, 280);
    }, 3000);
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = Array.from(doc.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  /* ---------- Active nav link (scroll spy) ---------- */
  const navLinks = Array.from(doc.querySelectorAll('.nav-list a'));
  const sections = Array.from(doc.querySelectorAll('main section[id]'));
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const hash = '#' + entry.target.id;
          navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === hash));
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  /* ---------- Projects: synced live from GitHub ---------- */
  const grid = doc.getElementById('projects-grid');
  if (!grid) return;

  const USERNAME = 'astralwaydev';
  const EXCLUDE = new Set(['astralwaydev']); // profile README repo

  const LANG_COLORS = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    HTML: '#e34c26',
    CSS: '#563d7c',
    SCSS: '#c6538c',
    PHP: '#4F5D95',
    Blade: '#f7523f',
    Python: '#3572A5',
    Dart: '#00B4AB',
    Shell: '#89e051',
    Vue: '#41b883',
    Svelte: '#ff3e00',
    Java: '#b07219',
    'C#': '#178600',
    'C++': '#f34b7d',
    C: '#555555',
    Ruby: '#701516',
    Go: '#00ADD8',
    Rust: '#dea584',
    'Jupyter Notebook': '#DA5B0B',
    Lua: '#000080',
    Astro: '#ff5a03'
  };

  const createEl = (tag, className, text) => {
    const el = doc.createElement(tag);
    if (className) el.className = className;
    if (text != null) el.textContent = text;
    return el;
  };

  const icon = (name, className) => {
    const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', className || 'icon');
    svg.setAttribute('aria-hidden', 'true');
    const use = doc.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#' + name);
    svg.appendChild(use);
    return svg;
  };

  const formatUpdated = (iso) => {
    if (!iso) return '';
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return 'Updated ' + date.toLocaleDateString('en', { month: 'short', year: 'numeric' });
  };

  const projectCard = (repo) => {
    const link = createEl('a', 'project-card card');
    link.href = repo.html_url;
    link.target = '_blank';
    link.rel = 'noopener';

    const top = createEl('div', 'project-top');
    const folder = createEl('span', 'project-icon');
    folder.appendChild(icon('i-repo'));
    top.appendChild(folder);
    top.appendChild(icon('i-ext', 'icon icon-ext'));

    const name = createEl('h3', 'project-name', repo.name);
    const desc = createEl('p', 'project-desc', repo.description || 'No description provided yet.');
    const meta = createEl('div', 'project-meta');

    if (repo.language) {
      const lang = createEl('span', 'meta-item');
      const dot = createEl('span', 'lang-dot');
      dot.style.setProperty('--dot', LANG_COLORS[repo.language] || '#38bdf8');
      lang.appendChild(dot);
      lang.appendChild(doc.createTextNode(repo.language));
      meta.appendChild(lang);
    }

    const stars = createEl('span', 'meta-item');
    stars.appendChild(icon('i-star'));
    stars.appendChild(doc.createTextNode(String(repo.stargazers_count || 0)));
    meta.appendChild(stars);

    const updated = formatUpdated(repo.pushed_at || repo.updated_at);
    if (updated) {
      const updatedEl = createEl('span', 'meta-item');
      updatedEl.appendChild(icon('i-clock'));
      updatedEl.appendChild(doc.createTextNode(updated));
      meta.appendChild(updatedEl);
    }

    link.append(top, name, desc, meta);
    return link;
  };

  const emptyState = (title, message) => {
    grid.innerHTML = '';
    const box = createEl('div', 'empty-state card');
    const iconWrap = createEl('span', 'empty-icon');
    iconWrap.appendChild(icon('i-rocket'));
    const heading = createEl('h3', '', title);
    const text = createEl('p', '', message);
    const cta = createEl('a', 'btn btn-primary btn-sm', 'Visit my GitHub');
    cta.href = 'https://github.com/' + USERNAME + '?tab=repositories';
    cta.target = '_blank';
    cta.rel = 'noopener';
    box.append(iconWrap, heading, text, cta);
    grid.appendChild(box);
  };

  const loadProjects = async () => {
    try {
      const response = await fetch(
        'https://api.github.com/users/' + USERNAME + '/repos?sort=pushed&per_page=100',
        { headers: { Accept: 'application/vnd.github+json' } }
      );
      if (!response.ok) throw new Error('GitHub API responded with ' + response.status);
      const repos = await response.json();

      const list = repos
        .filter((repo) => repo && !repo.fork && !EXCLUDE.has(String(repo.name).toLowerCase()))
        .sort((a, b) => new Date(b.pushed_at || 0) - new Date(a.pushed_at || 0))
        .slice(0, 6);

      if (!list.length) {
        emptyState(
          'Projects are on the way',
          "I'm currently building new things and will publish them soon. They'll show up here automatically once they go public."
        );
        grid.setAttribute('aria-busy', 'false');
        return;
      }

      grid.innerHTML = '';
      list.forEach((repo) => grid.appendChild(projectCard(repo)));
      grid.setAttribute('aria-busy', 'false');
    } catch (error) {
      emptyState('Could not load projects right now', 'Visit my GitHub profile to see the latest public repositories.');
      grid.setAttribute('aria-busy', 'false');
    }
  };

  loadProjects();
})();
