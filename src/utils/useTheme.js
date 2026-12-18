// Light / dark theme. The first paint is decided by the inline script in index.html
// (saved choice, else the system setting); this module takes over from there.
// The choice is kept in localStorage, no cookies.
import { ref } from 'vue';

const KEY = 'portfolio-theme';
export const THEME_MS = 1600; // keep in sync with --theme-ms in style.css
const META = { dark: '#0d0e10', light: '#dcebd9' };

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

function apply(next, animate) {
  if (!root || next === theme.value) return false;
  if (animate) {
    root.classList.add('theme-anim');
    animating.value = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
      root.classList.remove('theme-anim');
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
