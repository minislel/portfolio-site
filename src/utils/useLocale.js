import { ref, computed, watch } from 'vue';

function readStored() {
  try {
    return localStorage.getItem('portfolio-locale');
  } catch {
    return null;
  }
}

const currentLocale = ref(readStored() === 'en' ? 'en' : 'pl');

if (typeof document !== 'undefined') {
  document.documentElement.lang = currentLocale.value;
  watch(currentLocale, (v) => { document.documentElement.lang = v; });
}

export function useLocale() {
  function setLocale(lang) {
    currentLocale.value = lang;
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
