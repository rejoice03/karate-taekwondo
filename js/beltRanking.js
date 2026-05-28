/**
 * beltRanking.js
 * Handles the Belt Ranking section:
 *  - Keyboard & click activation of Geup belt cards
 *  - Modal open / close with full belt detail data
 *  - Trap focus inside open modal for accessibility
 */

/** @type {Record<string, {name: string, geup: string, stripeClass: string, stripeStyle: string, meaning: string, skills: string[]}>} */
const BELT_DATA = {
  white: {
    name: 'White Belt',
    geup: '10th Geup',
    stripeStyle: 'background:#ffffff; border:2px solid #c3c6d4;',
    meaning:
      'Signifies innocence — the beginning student who has no previous knowledge of Taekwondo. It is a blank canvas upon which all future learning will be painted.',
    skills: [
      'Basic Stances', 'Narani Seogi', 'Walking Stance',
      'Low Block (Arae Makgi)', 'Middle Punch (Momtong Jireugi)',
      'Front Kick (Ap Chagi)', 'Taeguk Il Jang (Poomsae)',
    ],
  },
  yellow: {
    name: 'Yellow Belt',
    geup: '8th Geup',
    stripeStyle: 'background:#facc15;',
    meaning:
      'Signifies earth, from which a plant sprouts and takes root as the foundation of Taekwondo is laid for the student.',
    skills: [
      'Inside Block (An Makgi)', 'High Block (Eolgul Makgi)',
      'Side Kick (Yeop Chagi)', 'Roundhouse Kick (Dollyo Chagi)',
      'Taeguk Yi Jang', 'Horse Stance (Juchum Seogi)',
    ],
  },
  green: {
    name: 'Green Belt',
    geup: '6th Geup',
    stripeStyle: 'background:#16a34a;',
    meaning:
      'Signifies the plant\'s growth as Taekwondo skills begin to develop, with techniques becoming more refined and powerful.',
    skills: [
      'Knife-hand Strike (Sonnal Chigi)', 'Back Kick (Dwi Chagi)',
      'Taeguk Sam Jang', 'Combination Kicks',
      'Reverse Punch (Bandae Jireugi)', 'Jump Front Kick',
    ],
  },
  blue: {
    name: 'Blue Belt',
    geup: '4th Geup',
    stripeStyle: 'background:#2563eb;',
    meaning:
      'Signifies the heaven towards which the plant matures into a towering tree as Taekwondo training reaches higher levels.',
    skills: [
      'Flying Side Kick (Twio Yeop Chagi)', 'Taeguk Sa Jang',
      'Crescent Kick (Bandal Chagi)', 'Spinning Back Kick',
      'Elbow Strike (Palkup Chigi)', 'Palm Block (Batangson Makgi)',
    ],
  },
  red: {
    name: 'Red Belt',
    geup: '2nd Geup',
    stripeStyle: 'background:#dc2626;',
    meaning:
      'Signifies danger — cautioning the student to exercise control and warning the opponent to stay away. It signals near-mastery of physical technique.',
    skills: [
      'Taeguk Chil Jang & Pal Jang', 'Spinning Hook Kick (Twio Huryeo Chagi)',
      'Jump Spinning Back Kick', 'Advanced Sparring Combinations',
      'Breaking Techniques (Kyokpa)', 'Full Poomsae Sequence',
    ],
  },
};

export function initBeltRanking() {
  const cards = document.querySelectorAll('.belt-card[data-belt]');
  const overlay = document.getElementById('beltModalOverlay');
  const modalClose = document.getElementById('beltModalClose');
  const modalStripe = document.getElementById('beltModalStripe');
  const modalTitle = document.getElementById('beltModalTitle');
  const modalGeup = document.getElementById('beltModalGeup');
  const modalDesc = document.getElementById('beltModalDesc');
  const modalSkills = document.getElementById('beltModalSkills');

  if (!overlay) return;

  // -------------------------------------------------------------------------
  // 1. Open modal with data for the selected belt
  // -------------------------------------------------------------------------
  const openModal = (beltKey) => {
    const data = BELT_DATA[beltKey];
    if (!data) return;

    // Populate modal content
    modalStripe.setAttribute('style', data.stripeStyle + ' width:80px; height:20px; border-radius:4px; margin:0 auto var(--space-6); box-shadow:0 2px 8px rgba(0,0,0,0.15);');
    modalTitle.textContent = data.name;
    modalGeup.textContent = data.geup;
    modalDesc.textContent = data.meaning;

    // Render skill tags
    modalSkills.innerHTML = data.skills
      .map((skill) => `<span class="belt-modal__skill-tag">${skill}</span>`)
      .join('');

    // Show the modal
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Focus the close button for keyboard users
    setTimeout(() => modalClose.focus(), 60);
  };

  // -------------------------------------------------------------------------
  // 2. Close modal
  // -------------------------------------------------------------------------
  const closeModal = () => {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  // -------------------------------------------------------------------------
  // 3. Event listeners
  // -------------------------------------------------------------------------
  cards.forEach((card) => {
    const beltKey = card.dataset.belt;

    card.addEventListener('click', () => openModal(beltKey));

    // Allow keyboard activation with Enter or Space
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(beltKey);
      }
    });
  });

  modalClose.addEventListener('click', closeModal);

  // Close by clicking the overlay backdrop
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  // Close with Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
      closeModal();
    }
  });

  // -------------------------------------------------------------------------
  // 4. Focus trap inside modal
  // -------------------------------------------------------------------------
  overlay.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusable = overlay.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}
