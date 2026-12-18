// Light / dark theme. The first paint is decided by the inline script in index.html
// (saved choice, else the system setting); this module takes over from there.
// The choice is kept in localStorage, no cookies.
import { ref } from 'vue';

const KEY = 'portfolio-theme';
export const THEME_MS = 1600; // keep in sync with --theme-ms in style.css
const META = { dark: '#0d0e10', light: '#dcebd9' };

// cubic-bezier(0.45, 0, 0.55, 1), the --theme-ease curve from style.css, for code that
// follows the transition by the clock
export function themeEase(t) {
  const x1 = 0.45, y1 = 0, x2 = 0.55, y2 = 1;
  const bez = (u, a, b) => 3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3;
  let lo = 0, hi = 1, u = t;
  for (let i = 0; i < 20; i++) { // bisection on x(u) = t, plenty for a colour blend
    if (bez(u, x1, x2) < t) lo = u; else hi = u;
    u = (lo + hi) / 2;
  }
  return bez(u, y1, y2);
}

const root = typeof document !== 'undefined' ? document.documentElement : null;
const theme = ref(root?.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
const animating = ref(false);
let timer = null;

function saved() {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}
const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// The palette tokens are inherited, so while they ease every element on the page gets its
// style recalculated on every frame. That is what makes slower phones stutter. Sections well
// off screen can't be seen changing anyway, so for the length of the transition they skip
// rendering (content-visibility: hidden) at their exact current size, which leaves the layout
// untouched. One that scrolls close to the viewport mid-transition is woken up early.
let skipped = [];
let scrollTick = false;
const near = (r) => r.bottom > -window.innerHeight * 0.75 && r.top < window.innerHeight * 1.75;
function skipOffscreen() {
  const els = [...document.querySelectorAll('main > *, #app > footer')];
  const rects = els.map((el) => el.getBoundingClientRect()); // all reads first, then writes
  els.forEach((el, i) => {
    const r = rects[i];
    if (near(r) || !r.height) return;
    el.style.containIntrinsicSize = `${r.width}px ${r.height}px`;
    el.style.contentVisibility = 'hidden';
    skipped.push(el);
  });
  if (skipped.length) window.addEventListener('scroll', onSkipScroll, { passive: true });
}
function wake(el) {
  el.style.contentVisibility = '';
  el.style.containIntrinsicSize = '';
}
function onSkipScroll() {
  if (scrollTick) return;
  scrollTick = true;
  requestAnimationFrame(() => {
    scrollTick = false;
    skipped = skipped.filter((el) => (near(el.getBoundingClientRect()) ? (wake(el), false) : true));
    if (!skipped.length) window.removeEventListener('scroll', onSkipScroll);
  });
}
function wakeAll() {
  skipped.forEach(wake);
  skipped = [];
  window.removeEventListener('scroll', onSkipScroll);
}

function apply(next, animate) {
  if (!root || next === theme.value) return false;
  if (animate) {
    skipOffscreen();
    root.classList.add('theme-anim');
    animating.value = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
      root.classList.remove('theme-anim');
      wakeAll();
      animating.value = false;
    }, THEME_MS + 60);
  }
  root.setAttribute('data-theme', next);
  theme.value = next;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META[next]);
  window.dispatchEvent(new CustomEvent('portfolio-theme', { detail: { theme: next, animate } }));
  return true;
}

export function setTheme(next) {
  if (animating.value) return false;
  const ok = apply(next, !reduced());
  if (ok) {
    try { localStorage.setItem(KEY, next); } catch { /* private mode: just not remembered */ }
  }
  return ok;
}

// follow the system setting live, unless the visitor picked a theme themselves
if (root && window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: light)').addEventListener?.('change', (e) => {
    if (!saved() && !animating.value) apply(e.matches ? 'light' : 'dark', !reduced());
  });
}

export function useTheme() {
  return { theme, animating, setTheme };
}
