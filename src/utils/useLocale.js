import { ref, computed, watch } from 'vue';
import { retype } from './retype.js';

function readStored() {
  try {
    return localStorage.getItem('portfolio-locale');
  } catch {
    return null;
  }
}

// No saved choice → follow the browser: Polish for Polish browsers, English for everyone else.
function detectBrowser() {
  if (typeof navigator === 'undefined') return 'pl';
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language || ''];
  for (const l of langs) {
    const code = String(l).toLowerCase().slice(0, 2);
    if (code === 'pl') return 'pl';
    if (code === 'en') return 'en';
  }
  return 'en';
}

const stored = readStored();
const currentLocale = ref(stored === 'pl' || stored === 'en' ? stored : detectBrowser());
// where the switch is heading while the text is still being retyped
const pendingLocale = ref(null);

if (typeof document !== 'undefined') {
  document.documentElement.lang = currentLocale.value;
  watch(currentLocale, (v) => { document.documentElement.lang = v; });
}

export function useLocale() {
  function setLocale(lang) {
    if (lang === currentLocale.value || pendingLocale.value) return;
    const apply = () => { currentLocale.value = lang; };
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof requestAnimationFrame === 'undefined') {
      apply();
    } else {
      pendingLocale.value = lang;
      retype(apply).finally(() => { pendingLocale.value = null; });
    }
    try {
      localStorage.setItem('portfolio-locale', lang);
    } catch {
      /* storage blocked – keep it in memory */
    }
  }

  function toggleLocale() {
    setLocale(currentLocale.value === 'pl' ? 'en' : 'pl');
  }

  const locale = computed(() => currentLocale.value);
  // for the switch itself, so it flips on click and not after the erase
  const uiLocale = computed(() => pendingLocale.value ?? currentLocale.value);

  function t(plText, enText) {
    return currentLocale.value === 'pl' ? plText : enText;
  }

  return { locale, uiLocale, setLocale, toggleLocale, t };
}
