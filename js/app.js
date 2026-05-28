/**
 * app.js — Master Application Coordinator
 * Imports and initialises all feature modules after the DOM is ready.
 */

import { initAnimations } from './animations.js';
import { initNavigation } from './navigation.js';
import { initBeltRanking } from './beltRanking.js';
import { initClubDirectory } from './clubDirectory.js';

/**
 * Boot sequence — runs after DOM is fully parsed.
 */
function boot() {
  // 1. Scroll-reveal entrance animations (must be first so elements are observed
  //    before clubDirectory renders dynamic cards that have their own mini-observer)
  initAnimations();

  // 2. Sticky header + mobile drawer + active-link tracking
  initNavigation();

  // 3. Belt Ranking interactive cards & detail modal
  initBeltRanking();

  // 4. Clubs directory — search, filter, load-more, dynamic render
  initClubDirectory();

  // 5. Register buttons (all of them) — scroll to contact section
  document.querySelectorAll('#headerRegisterBtn, #drawerRegisterBtn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  console.info('[Kerala Taekwondo] App initialised ✅');
}

// Guard: run after DOM parsing is complete
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
