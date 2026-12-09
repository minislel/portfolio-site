// v-reveal: fades an element in once it scrolls into view.
// Optional value = delay in ms (for staggering lists).
let io = null;

function getObserver() {
  if (io || typeof window === 'undefined' || !('IntersectionObserver' in window)) return io;
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
  );
  return io;
}

export const vReveal = {
  mounted(el, binding) {
    el.classList.add('reveal');
    if (binding.value != null) el.style.setProperty('--d', `${binding.value}ms`);
    const obs = getObserver();
    if (obs) obs.observe(el);
    else el.classList.add('is-in');
  },
  unmounted(el) {
    if (io) io.unobserve(el);
  },
};

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
