/**
 * navigation.js
 * Handles:
 *  - Sticky header scroll state
 *  - Mobile drawer open / close
 *  - Active nav link tracking via IntersectionObserver
 *  - Smooth scroll for anchor links
 */

export function initNavigation() {
  const header = document.getElementById('appHeader');
  const menuBtn = document.getElementById('menuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('drawerOverlay');
  const closeBtn = document.getElementById('drawerCloseBtn');
  const navLinks = document.querySelectorAll('[data-nav-link]');
  const sections = document.querySelectorAll('main section[id], section[id]');

  // -------------------------------------------------------------------------
  // 1. Sticky header — add scrolled class after 10px
  // -------------------------------------------------------------------------
  const handleScroll = () => {
    header.classList.toggle('app-header--scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load

  // -------------------------------------------------------------------------
  // 2. Mobile drawer helpers
  // -------------------------------------------------------------------------
  const openDrawer = () => {
    drawer.classList.add('is-open');
    overlay.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.setAttribute('aria-hidden', 'false');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    // Focus the close button for accessibility
    setTimeout(() => closeBtn.focus(), 60);
  };

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    overlay.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    menuBtn.focus();
  };

  menuBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  // Close drawer with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  // Close drawer when a nav link is clicked
  document.querySelectorAll('.drawer__nav-link').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  // -------------------------------------------------------------------------
  // 3. Smooth scroll for all [data-nav-link] anchors
  // -------------------------------------------------------------------------
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const headerHeight = header.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // -------------------------------------------------------------------------
  // 4. Active nav link — highlight link of whichever section is in view
  // -------------------------------------------------------------------------
  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const match = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('app-nav__link--active', match);
      link.classList.toggle('drawer__nav-link--active', match);
    });
  };

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    },
    {
      rootMargin: `-${header.offsetHeight + 20}px 0px -55% 0px`,
      threshold: 0,
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}
