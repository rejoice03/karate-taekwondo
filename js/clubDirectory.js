/**
 * clubDirectory.js
 * Handles the Affiliated Clubs Directory:
 *  - Static club data store
 *  - Live search + district filtering (instant, no reload)
 *  - Progressive "Load More" pagination
 *  - Dynamic card rendering with smooth entrance animations
 */

/** @typedef {{ id: number, name: string, district: string, coach: string, desc: string, image: string|null, certified: boolean }} Club */

/** @type {Club[]} */
const CLUBS_DATA = [
  {
    id: 1,
    name: 'Trivandrum Taekwondo Academy',
    district: 'Thiruvananthapuram',
    coach: 'Master R. Kumar (5th Dan)',
    desc: 'Focusing on both Kyorugi (Sparring) and Poomsae (Forms). One of Kerala\'s most reputed dojangs with state championship wins.',
    image: 'assets/dojang-trivandrum.jpg',
    certified: true,
  },
  {
    id: 2,
    name: 'Kochi Combat Club',
    district: 'Ernakulam',
    coach: 'Master A. George (4th Dan)',
    desc: 'Specialized training facility for competitive athletes. Elite sparring programs and national-level coaching available.',
    image: 'assets/belts-kochi.jpg',
    certified: true,
  },
  {
    id: 3,
    name: 'Calicut Martial Arts',
    district: 'Kozhikode',
    coach: 'Instructor S. Nair (2nd Dan)',
    desc: 'Traditional martial arts training center with a focus on discipline and fitness for all ages. Pending certification renewal.',
    image: null,
    certified: false,
  },
  {
    id: 4,
    name: 'Thrissur Taekwondo Centre',
    district: 'Thrissur',
    coach: 'Master P. Menon (3rd Dan)',
    desc: 'Comprehensive training from beginner to advanced levels. Active in state-level and national tournaments.',
    image: null,
    certified: true,
  },
  {
    id: 5,
    name: 'Kollam Taekwondo School',
    district: 'Kollam',
    coach: 'Master J. Thomas (3rd Dan)',
    desc: 'Family-friendly dojang with dedicated kids programmes and adult fitness classes. State association certified.',
    image: null,
    certified: true,
  },
  {
    id: 6,
    name: 'Palakkad Combat Academy',
    district: 'Palakkad',
    coach: 'Instructor M. Krishnan (1st Dan)',
    desc: 'Rapidly growing academy focused on youth development and grassroots Taekwondo in the Palakkad district.',
    image: null,
    certified: false,
  },
];

const PAGE_SIZE = 3; // clubs shown per page load

/**
 * Builds the HTML for a single club card.
 * @param {Club} club
 * @returns {string}
 */
function buildClubCard(club) {
  const badgeClass = club.certified ? 'club-card__badge--certified' : 'club-card__badge--pending';
  const badgeText = club.certified ? 'Certified' : 'Pending Renewal';
  const btnClass = club.certified ? 'btn btn--outline' : 'btn btn--ghost club-card__cta--pending';

  const imageHtml = club.image
    ? `<img
         class="club-card__image"
         src="${club.image}"
         alt="Training hall at ${club.name}"
         loading="lazy"
         decoding="async"
       >
       <div class="club-card__overlay" aria-hidden="true"></div>`
    : `<div class="club-card__image-placeholder">
         <span class="material-symbols-outlined" aria-hidden="true">storefront</span>
       </div>`;

  return `
    <article class="club-card reveal" role="listitem" aria-label="${club.name}, ${club.district}">
      <div class="club-card__image-wrap">
        ${imageHtml}
        <span class="club-card__badge ${badgeClass}">${badgeText}</span>
      </div>
      <div class="club-card__body">
        <h3 class="club-card__name">${club.name}</h3>
        <p class="club-card__location">
          <span class="material-symbols-outlined" aria-hidden="true">pin_drop</span>
          ${club.district}
        </p>
        <p class="club-card__desc">${club.coach ? `<strong>Head Coach:</strong> ${club.coach}. ` : ''}${club.desc}</p>
        <button class="${btnClass} club-card__cta" aria-label="View details for ${club.name}">
          View Details
          ${club.certified ? '<span class="material-symbols-outlined btn-arrow" aria-hidden="true">arrow_forward</span>' : ''}
        </button>
      </div>
    </article>
  `;
}

/**
 * Builds the empty-state HTML.
 * @param {string} query
 * @returns {string}
 */
function buildEmptyState(query) {
  return `
    <div class="club-directory__empty">
      <span class="material-symbols-outlined" aria-hidden="true">search_off</span>
      <h3>No clubs found</h3>
      <p>No clubs match "${query}". Try a different search or district filter.</p>
    </div>
  `;
}

export function initClubDirectory() {
  const grid = document.getElementById('clubGrid');
  const searchInput = document.getElementById('clubSearchInput');
  const distFilter = document.getElementById('districtFilter');
  const loadMoreBtn = document.getElementById('loadMoreBtn');

  if (!grid) return;

  let filteredClubs = [...CLUBS_DATA];
  let visibleCount = PAGE_SIZE;

  // -------------------------------------------------------------------------
  // 1. Render cards currently visible
  // -------------------------------------------------------------------------
  const renderCards = () => {
    const slice = filteredClubs.slice(0, visibleCount);

    if (filteredClubs.length === 0) {
      const query = searchInput.value.trim() || distFilter.value || 'your search';
      grid.innerHTML = buildEmptyState(query);
      loadMoreBtn.style.display = 'none';
      return;
    }

    grid.innerHTML = slice.map(buildClubCard).join('');
    loadMoreBtn.style.display = visibleCount >= filteredClubs.length ? 'none' : 'inline-block';

    // Trigger scroll reveal on newly rendered cards
    requestAnimationFrame(() => {
      grid.querySelectorAll('.club-card.reveal').forEach((el) => {
        // Small delay so browser has painted the elements before observing
        revealCard(el);
      });
    });
  };

  // -------------------------------------------------------------------------
  // 2. Tiny local reveal for dynamically rendered cards
  // -------------------------------------------------------------------------
  const revealCard = (el) => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(el);
  };

  // -------------------------------------------------------------------------
  // 3. Filtering logic
  // -------------------------------------------------------------------------
  const applyFilters = () => {
    const query = searchInput.value.trim().toLowerCase();
    const district = distFilter.value.toLowerCase();

    filteredClubs = CLUBS_DATA.filter((club) => {
      const matchesSearch =
        !query ||
        club.name.toLowerCase().includes(query) ||
        club.district.toLowerCase().includes(query) ||
        club.coach.toLowerCase().includes(query) ||
        club.desc.toLowerCase().includes(query);

      const matchesDistrict =
        !district || club.district.toLowerCase() === district;

      return matchesSearch && matchesDistrict;
    });

    visibleCount = PAGE_SIZE; // reset pagination on new filter
    renderCards();
  };

  // -------------------------------------------------------------------------
  // 4. Event listeners
  // -------------------------------------------------------------------------

  // Debounce search to avoid hammering renders on every keystroke
  let debounceTimer;
  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(applyFilters, 220);
  });

  distFilter.addEventListener('change', applyFilters);

  loadMoreBtn.addEventListener('click', () => {
    visibleCount += PAGE_SIZE;
    renderCards();
    // Scroll to the first newly revealed card smoothly
    const cards = grid.querySelectorAll('.club-card');
    const firstNew = cards[visibleCount - PAGE_SIZE];
    if (firstNew) {
      setTimeout(() => firstNew.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
    }
  });

  // -------------------------------------------------------------------------
  // 5. Initial render
  // -------------------------------------------------------------------------
  renderCards();
}
