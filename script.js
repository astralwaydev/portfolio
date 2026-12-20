(() => {
  'use strict';

  const doc = document;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const yearEl = doc.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const timeEl = doc.getElementById('local-time');
  if (timeEl) {
    const timeFormat = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const tick = () => {
      timeEl.textContent = timeFormat.format(new Date());
    };
    tick();
    window.setInterval(tick, 30000);
  }

  const cover = doc.querySelector('.hero-cover');
  const coverTrack = doc.getElementById('cover-track');
  if (cover && coverTrack) {
    const frame = cover.querySelector('.cover-frame');
    const slides = Array.from(coverTrack.querySelectorAll('.cover-slide'));
    const ticks = Array.from(cover.querySelectorAll('.cover-tick'));
    const currentEl = doc.getElementById('cover-current');
    const pauseBtn = cover.querySelector('.cover-pause');
    const prevBtn = cover.querySelector('.cover-prev');
    const nextBtn = cover.querySelector('.cover-next');
    const DURATION = 6000;

    let slideIndex = 0;
    let userPaused = false;
    let keyboardFocus = false;
    let timer = null;
    const canAuto = !reduceMotion && slides.length > 1;

    if (pauseBtn && !canAuto) pauseBtn.hidden = true;

    const restartProgress = () => {
      const activeTick = ticks[slideIndex];
      if (!activeTick) return;
      activeTick.classList.remove('is-active');
      void activeTick.offsetWidth;
      activeTick.classList.add('is-active');
    };

    const isRunning = () => canAuto && !userPaused && !keyboardFocus && !doc.hidden;

    const schedule = () => {
      if (timer) {
        window.clearTimeout(timer);
        timer = null;
      }
      if (!isRunning()) {
        cover.classList.add('is-paused');
        return;
      }
      cover.classList.remove('is-paused');
      restartProgress();
      timer = window.setTimeout(() => show(slideIndex + 1), DURATION);
    };

    const show = (target) => {
      const total = slides.length;
      slideIndex = ((target % total) + total) % total;
      coverTrack.style.transform = 'translateX(' + -slideIndex * 100 + '%)';

      slides.forEach((slide, i) => {
        const active = i === slideIndex;
        slide.classList.toggle('is-active', active);
        if (active) slide.removeAttribute('aria-hidden');
        else slide.setAttribute('aria-hidden', 'true');
      });

      ticks.forEach((tick, i) => {
        const active = i === slideIndex;
        tick.classList.toggle('is-active', active);
        if (active) tick.setAttribute('aria-current', 'true');
        else tick.removeAttribute('aria-current');
      });

      if (currentEl) currentEl.textContent = String(slideIndex + 1).padStart(2, '0');
      schedule();
    };

    if (slides.length > 1) {
      if (prevBtn) prevBtn.addEventListener('click', () => show(slideIndex - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => show(slideIndex + 1));
      ticks.forEach((tick, i) => tick.addEventListener('click', () => show(i)));

      if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
          userPaused = !userPaused;
          pauseBtn.setAttribute('aria-pressed', String(userPaused));
          pauseBtn.setAttribute('aria-label', userPaused ? 'Play slideshow' : 'Pause slideshow');
          keyboardFocus = false;
          schedule();
        });
      }

      cover.addEventListener('focusin', (event) => {
        let visible = false;
        try {
          visible = Boolean(event.target.matches && event.target.matches(':focus-visible'));
        } catch (error) {
          visible = true;
        }
        if (!visible) return;
        keyboardFocus = true;
        schedule();
      });
      cover.addEventListener('focusout', (event) => {
        if (!cover.contains(event.relatedTarget)) {
          keyboardFocus = false;
          schedule();
        }
      });
      cover.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          show(slideIndex - 1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          show(slideIndex + 1);
        }
      });

      if (frame) {
        let startX = 0;
        let startY = 0;
        let tracking = false;
        frame.addEventListener('pointerdown', (event) => {
          if (event.pointerType === 'mouse') return;
          tracking = true;
          startX = event.clientX;
          startY = event.clientY;
        });
        const endSwipe = (event) => {
          if (!tracking) return;
          tracking = false;
          const dx = event.clientX - startX;
          const dy = event.clientY - startY;
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
            show(slideIndex + (dx < 0 ? 1 : -1));
          }
        };
        frame.addEventListener('pointerup', endSwipe);
        frame.addEventListener('pointercancel', () => {
          tracking = false;
        });
      }

      doc.addEventListener('visibilitychange', schedule);
    }

    schedule();
  }

  const toggle = doc.querySelector('.nav-toggle');
  const nav = doc.getElementById('primary-nav');
  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
    doc.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) setOpen(false);
    });
  }

  const revealEls = Array.from(doc.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  const navLinks = Array.from(doc.querySelectorAll('.nav-link'));
  const sections = Array.from(doc.querySelectorAll('main section[id]'));
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const clearActive = () => {
      navLinks.forEach((link) => link.removeAttribute('aria-current'));
    };
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const active = navLinks.find((link) => link.getAttribute('href') === '#' + entry.target.id);
          clearActive();
          if (active) active.setAttribute('aria-current', 'true');
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  const grid = doc.getElementById('projects-grid');
  if (!grid) return;

  const USERNAME = 'astralwaydev';
  const EXCLUDE = new Set(['astralwaydev']);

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

  const icon = (name) => {
    const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'icon');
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

  const projectRow = (repo, index) => {
    const row = createEl('a', 'work-row');
    row.href = repo.html_url;
    row.target = '_blank';
    row.rel = 'noopener';

    const num = createEl('span', 'work-num', String(index + 1).padStart(2, '0'));
    num.setAttribute('aria-hidden', 'true');

    const main = createEl('div', 'work-main');
    const name = createEl('h3', 'work-name', repo.name);
    const desc = createEl('p', 'work-desc', repo.description || 'No description provided yet.');
    main.append(name, desc);

    const side = createEl('div', 'work-side');

    if (repo.language) {
      const lang = createEl('span', 'work-lang');
      const dot = createEl('span', 'lang-dot');
      dot.style.setProperty('--dot', LANG_COLORS[repo.language] || '#c4451f');
      lang.append(dot, doc.createTextNode(repo.language));
      side.appendChild(lang);
    }

    const stars = Number(repo.stargazers_count || 0);
    if (stars > 0) {
      side.appendChild(createEl('span', 'work-stars', stars + (stars === 1 ? ' star' : ' stars')));
    }

    const updated = formatUpdated(repo.pushed_at || repo.updated_at);
    if (updated) side.appendChild(createEl('span', 'work-updated', updated));

    const arrow = createEl('span', 'work-arrow');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.appendChild(icon('i-arrow-ne'));
    side.appendChild(arrow);

    row.append(num, main, side);
    row.style.animationDelay = (index * 70) + 'ms';
    return row;
  };

  const showNote = (title, message, linkLabel, linkHref) => {
    grid.innerHTML = '';
    const box = createEl('div', 'work-empty');
    box.appendChild(createEl('p', 'work-empty-title', title));
    box.appendChild(createEl('p', 'work-empty-text', message));
    const link = createEl('a', 'text-link', linkLabel);
    link.href = linkHref;
    link.target = '_blank';
    link.rel = 'noopener';
    link.appendChild(icon('i-arrow-ne'));
    box.appendChild(link);
    grid.appendChild(box);
  };

  const reposUrl = 'https://github.com/' + USERNAME + '?tab=repositories';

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
        showNote(
          'Projects are on the way.',
          'New work will appear here automatically as soon as it goes public.',
          'Visit GitHub',
          reposUrl
        );
        grid.setAttribute('aria-busy', 'false');
        return;
      }

      grid.innerHTML = '';
      list.forEach((repo, index) => grid.appendChild(projectRow(repo, index)));
      grid.setAttribute('aria-busy', 'false');
    } catch (error) {
      showNote(
        "Projects couldn't load right now.",
        "GitHub's API may be busy or rate-limited. You can still browse the repositories directly.",
        'Browse on GitHub',
        reposUrl
      );
      grid.setAttribute('aria-busy', 'false');
    }
  };

  loadProjects();
})();
