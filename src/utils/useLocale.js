import { ref, computed, watch, nextTick } from 'vue';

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

if (typeof document !== 'undefined') {
  document.documentElement.lang = currentLocale.value;
  watch(currentLocale, (v) => { document.documentElement.lang = v; });
}

export function useLocale() {
  function setLocale(lang) {
    if (lang === currentLocale.value) return;
    const apply = () => { currentLocale.value = lang; };
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    // crossfade the whole page instead of letting the text jump; older browsers just switch
    if (document.startViewTransition && !reduced) {
      const root = document.documentElement;
      root.classList.add('vt-lang');
      document
        .startViewTransition(() => { apply(); return nextTick(); })
        .finished.finally(() => root.classList.remove('vt-lang'));
    } else {
      apply();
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

  function t(plText, enText) {
    return currentLocale.value === 'pl' ? plText : enText;
  }

  return { locale, setLocale, toggleLocale, t };
}
