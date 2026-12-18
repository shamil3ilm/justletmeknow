(function () {
  /* Single source of truth for the displayed person name across the page */
  const SITE_CONFIG = {
    personName: 'Mohamed Shamil',
  };

  if (SITE_CONFIG.personName) {
    document.querySelectorAll('[data-person-name]').forEach(function (el) {
      el.textContent = SITE_CONFIG.personName;
    });
    document.title = 'just let me know. | ' + SITE_CONFIG.personName;

    const authorMeta = document.querySelector('meta[name="author"]');
    if (authorMeta) authorMeta.setAttribute('content', SITE_CONFIG.personName);

    ['meta[property="og:title"]', 'meta[name="twitter:title"]'].forEach(function (sel) {
      const tag = document.querySelector(sel);
      if (tag) tag.setAttribute('content', 'just let me know. | ' + SITE_CONFIG.personName);
    });
  }

  const root = document.documentElement;
  const header = document.getElementById('site-header');

  /* Light / dark theme toggle (matching mohamedshamil.justletmeknow.app) */
  const themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
    });
  }

  if (!header) return;

  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile navigation drawer */
  const menuBtn = header.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');

  if (menuBtn && nav) {
    const setMenu = function (open) {
      header.classList.toggle('menu-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    menuBtn.addEventListener('click', function () {
      setMenu(!header.classList.contains('menu-open'));
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });

    document.addEventListener('click', function (event) {
      if (header.classList.contains('menu-open') && !header.contains(event.target)) {
        setMenu(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('menu-open')) {
        setMenu(false);
        menuBtn.focus();
      }
    });

    window.matchMedia('(min-width: 721px)').addEventListener('change', function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* Scrollspy */
  const links = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
  const targets = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && targets.length) {
    const visible = new Map();
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      });
      let best = null;
      let bestRatio = 0;
      visible.forEach(function (ratio, id) {
        if (ratio > bestRatio) {
          best = id;
          bestRatio = ratio;
        }
      });
      links.forEach(function (a) {
        a.classList.toggle('is-active', best !== null && a.getAttribute('href') === '#' + best);
      });
    }, { rootMargin: '-80px 0px -45% 0px', threshold: [0, 0.2, 0.5] });

    targets.forEach(function (target) { spy.observe(target); });
  }
})();
