/**
 * animations.js
 * Scroll-triggered reveal using IntersectionObserver.
 * Applies `.is-visible` to elements with `.reveal` when they enter the viewport.
 */

export function initAnimations() {
  const revealEls = document.querySelectorAll('.reveal, .reveal--left, .reveal--right');

  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Once revealed, stop observing to avoid re-triggering
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}
