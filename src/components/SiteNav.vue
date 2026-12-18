<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import { useLocale } from '../utils/useLocale.js';

const { t, locale, uiLocale, setLocale } = useLocale();

const links = computed(() => [
  { id: 'o-mnie', label: t('O mnie', 'About'), tone: 'blue' },
  { id: 'doswiadczenie', label: t('Doświadczenie', 'Experience'), tone: 'green' },
  { id: 'technologie', label: t('Stack', 'Stack'), tone: 'orange' },
  { id: 'projekty', label: t('Projekty', 'Projects'), tone: 'rose' },
  { id: 'activity-extras', label: t('Poza pracą', 'Beyond work'), tone: 'yellow' },
]);

const active = ref('');
const scrolled = ref(false);
const progress = ref(0);
const menuOpen = ref(false);

const listRef = ref(null);
const itemRefs = {};
const indicator = ref({ x: 0, w: 0, visible: false });

const activeTone = computed(() => links.value.find((l) => l.id === active.value)?.tone || 'blue');

function setItemRef(el, id) {
  if (el) itemRefs[id] = el;
}

function placeIndicator() {
  const el = itemRefs[active.value];
  const list = listRef.value;
  if (!el || !list) {
    indicator.value = { ...indicator.value, visible: false };
    return;
  }
  const a = el.getBoundingClientRect();
  const b = list.getBoundingClientRect();
  indicator.value = { x: a.left - b.left, w: a.width, visible: true };
}
// measure right after a frame is painted, when reading layout costs nothing
// (doing it while other DOM changes are pending forces an extra layout)
let placing = false;
function placeSoon() {
  if (placing) return;
  placing = true;
  requestAnimationFrame(() => setTimeout(() => { placing = false; placeIndicator(); }, 0));
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(update);
}
function update() {
  {
    const y = window.scrollY;
    scrolled.value = y > 24;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.value = max > 0 ? Math.min(1, y / max) : 0;

    const probe = y + window.innerHeight * 0.35;
    let current = '';
    for (const l of links.value) {
      const el = document.getElementById(l.id);
      if (el && probe >= el.offsetTop) current = l.id;
    }
    if (current !== active.value) active.value = current;
    ticking = false;
  }
}

function go(id) {
  menuOpen.value = false;
  const el = document.getElementById(id);
  if (!el) return;
  // contact links live in the hero, keep them in the middle of the screen
  el.scrollIntoView({ behavior: 'smooth', block: id === 'kontakt' ? 'center' : 'start' });
  history.replaceState(null, '', `#${id}`);
}

function onKey(e) {
  if (e.key === 'Escape' && menuOpen.value) menuOpen.value = false;
}

watch(menuOpen, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : '';
});
watch([active, locale], placeSoon);

let ro = null;
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', placeSoon, { passive: true });
  window.addEventListener('keydown', onKey);
  if (listRef.value && 'ResizeObserver' in window) {
    ro = new ResizeObserver(placeSoon);
    ro.observe(listRef.value);
  }
  // first read after the first paint: in the very first frame the freshly mounted page has
  // no layout yet and reading offsets would force the whole thing to lay out early
  requestAnimationFrame(() => setTimeout(update, 0));
  // fonts change link widths
  document.fonts?.ready.then(placeSoon);
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', placeSoon);
  window.removeEventListener('keydown', onKey);
  ro?.disconnect();
  document.documentElement.style.overflow = '';
});
</script>

<template>
  <header :class="['nav', 'tone-' + activeTone, { 'is-scrolled': scrolled || menuOpen }]">
    <div class="nav-inner wrap">
      <a href="#top" class="nav-home" :aria-label="t('Na górę strony', 'Back to top')" @click.prevent="go('top')">
        <svg viewBox="0 0 28 28" aria-hidden="true">
          <rect x="1" y="1" width="26" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="1.5" />
          <path d="M8 19V9l6 6 6-6v10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </a>

      <nav class="nav-links" :aria-label="t('Główna nawigacja', 'Main navigation')">
        <ul ref="listRef">
          <li v-for="l in links" :key="l.id">
            <a
              :href="'#' + l.id"
              :ref="(el) => setItemRef(el, l.id)"
              :class="{ 'is-active': active === l.id }"
              :aria-current="active === l.id ? 'true' : null"
              @click.prevent="go(l.id)"
            ><span :class="{ hdr: active === l.id }">{{ l.label }}</span></a>
          </li>
        </ul>
        <span
          class="nav-indicator"
          :style="{ transform: `translateX(${indicator.x}px)`, width: indicator.w + 'px', opacity: indicator.visible ? 1 : 0 }"
          aria-hidden="true"
        ></span>
      </nav>

      <div class="nav-right">
        <button
          class="lang"
          :class="'is-' + uiLocale"
          type="button"
          role="switch"
          :aria-checked="uiLocale === 'en'"
          :aria-label="t('Przełącz na angielski', 'Switch to Polish')"
          :title="uiLocale === 'pl' ? 'English' : 'Polski'"
          @click="setLocale(uiLocale === 'pl' ? 'en' : 'pl')"
        >
          <span class="lang-thumb" aria-hidden="true"></span>
          <span class="flag f-pl" aria-hidden="true">🇵🇱</span>
          <span class="flag f-en" aria-hidden="true">🇬🇧</span>
        </button>
        <a href="#kontakt" class="nav-cta" @click.prevent="go('kontakt')"><span class="hdr">{{ t('Kontakt', 'Contact') }}</span></a>
        <button
          class="burger"
          :class="{ open: menuOpen }"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? t('Zamknij menu', 'Close menu') : t('Otwórz menu', 'Open menu')"
          @click="menuOpen = !menuOpen"
        >
          <span></span><span></span>
        </button>
      </div>
    </div>
    <div class="nav-progress" :style="{ transform: `scaleX(${progress})` }" aria-hidden="true"></div>

    <Transition name="menu">
      <div v-if="menuOpen" id="mobile-menu" class="m-menu">
        <ol class="wrap">
          <li v-for="(l, i) in links" :key="l.id" :class="'tone-' + l.tone" :style="{ '--i': i }">
            <a :href="'#' + l.id" @click.prevent="go(l.id)">
              <span class="m-idx mono">0{{ i + 1 }}</span><span class="hdr">{{ l.label }}</span>
            </a>
          </li>
        </ol>
        <div class="wrap">
          <a href="#kontakt" class="m-cta" :style="{ '--i': links.length }" @click.prevent="go('kontakt')"><span class="hdr">{{ t('Kontakt', 'Contact') }}</span></a>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  height: var(--nav-h);
  border-bottom: 1px solid transparent;
  transition: background-color .35s var(--ease), border-color .35s var(--ease);
}
.nav.is-scrolled {
  background: var(--bg-glass);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom-color: var(--line);
}

.nav-inner {
  height: 100%;
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-home {
  color: var(--text);
  width: 30px;
  height: 30px;
  flex: none;
  transition: color .3s;
}
.nav-home:hover { color: var(--accent); }
.nav-home svg { width: 100%; height: 100%; }

@media screen and (dynamic-range: high) and (forced-colors: none) {
  html:not([data-theme='light']) .nav-home:not(:hover) svg {
    --cut: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23000'%3E%3Crect x='1' y='1' width='26' height='26' rx='6' stroke-width='1.5'/%3E%3Cpath d='M8 19V9l6 6 6-6v10' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
    background: #fff var(--hdr-white) center / cover no-repeat;
    -webkit-mask: var(--cut) center / contain no-repeat;
    mask: var(--cut) center / contain no-repeat;
  }
  html:not([data-theme='light']) .nav-home:not(:hover) svg > * { visibility: hidden; }

  /* HDR text scrolling underneath would shine through the 94% background */
  .nav.is-scrolled {
    background: var(--bg);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}

.nav-links { position: relative; height: 100%; display: flex; align-items: center; }
.nav-links ul { display: flex; gap: .25rem; height: 100%; align-items: center; }
.nav-links a {
  display: block;
  padding: .5rem .75rem;
  font-size: .94rem;
  color: var(--text-2);
  transition: color .25s;
}
.nav-links a:hover { color: var(--text); }
.nav-links a.is-active { color: var(--text); }

.nav-indicator {
  position: absolute;
  left: 0;
  bottom: -1px;
  height: 2px;
  background: var(--accent);
  transition: transform .5s var(--ease-out), width .5s var(--ease-out), opacity .3s, background-color .5s;
}

.nav-right {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

/* Flag glyphs from Twemoji (CC-BY 4.0, github.com/twitter/twemoji), subset to PL + GB.
   Windows has no flag emoji of its own, it would show plain "PL" / "GB" letters. */
@font-face {
  font-family: 'Twemoji Flags';
  src: url('/flags-pl-gb.woff2') format('woff2');
  unicode-range: U+1F1E6-1F1FF;
  font-display: swap;
}

.lang {
  --w: 34px;
  position: relative;
  display: grid;
  grid-template-columns: var(--w) var(--w);
  align-items: center;
  height: 34px;
  padding: 0;
  border: 1px solid var(--line-2);
  border-radius: var(--r);
  background: var(--bg);
  cursor: pointer;
  transition: border-color .25s;
}
.lang:hover { border-color: var(--text-3); }
.lang:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.lang-thumb {
  position: absolute;
  top: 3px; left: 3px;
  width: calc(var(--w) - 6px);
  height: calc(100% - 6px);
  border-radius: calc(var(--r) - 3px);
  background: var(--surface-2);
  border: 1px solid var(--line-2);
  transition: transform .45s var(--ease-out);
}
.lang.is-en .lang-thumb { transform: translateX(var(--w)); }
.flag {
  position: relative;
  font-family: 'Twemoji Flags', 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif;
  font-size: 1.05rem;
  line-height: 1;
  text-align: center;
  filter: grayscale(1);
  opacity: .4;
  transition: filter .35s, opacity .35s;
}
.lang.is-pl .f-pl,
.lang.is-en .f-en { filter: none; opacity: 1; }
.lang:hover .flag { opacity: .75; }
.lang.is-pl:hover .f-pl,
.lang.is-en:hover .f-en { opacity: 1; }

.nav-cta {
  font-size: .92rem;
  font-weight: 600;
  padding: .5rem .9rem;
  border: 1px solid var(--line-2);
  border-radius: var(--r);
  transition: border-color .25s, background-color .25s;
}
.nav-cta:hover { border-color: var(--text-3); background: var(--surface); }

.nav-progress {
  position: absolute;
  left: 0; right: 0; bottom: -1px;
  height: 1px;
  background: var(--accent);
  transform-origin: left;
  opacity: .7;
  transition: background-color .5s;
}

.burger {
  display: none;
  width: 40px;
  height: 40px;
  position: relative;
}
.burger span {
  position: absolute;
  left: 10px; right: 10px;
  height: 1.5px;
  background: var(--text) var(--hdr-white) center / cover no-repeat;
  transition: transform .4s var(--ease-out), top .4s var(--ease-out);
}
.burger span:first-child { top: 15px; }
.burger span:last-child { top: 24px; }
.burger.open span:first-child { top: 19.5px; transform: rotate(45deg); }
.burger.open span:last-child { top: 19.5px; transform: rotate(-45deg); }

/* Mobile menu */
.m-menu {
  position: fixed;
  top: var(--nav-h);
  left: 0; right: 0;
  height: calc(100dvh - var(--nav-h));
  background: var(--bg);
  overflow-y: auto;
  padding: 2rem 0;
}
.m-menu ol { display: flex; flex-direction: column; }
.m-menu li {
  border-bottom: 1px solid var(--line);
  animation: m-in .6s var(--ease-out) both;
  animation-delay: calc(var(--i) * 45ms + 60ms);
}
.m-menu a {
  display: flex;
  align-items: baseline;
  gap: 1rem;
  padding: 1.05rem 0;
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}
.m-idx { font-size: .8rem; color: var(--accent); font-weight: 500; }
/* contact lives inside About, so it is an action, not a numbered section */
.m-menu .m-cta {
  display: block;
  margin-top: 1.75rem;
  padding: .95rem 1rem;
  text-align: center;
  font-family: var(--font-sans);
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0;
  border: 1px solid var(--line-2);
  border-radius: var(--r);
  animation: m-in .6s var(--ease-out) both;
  animation-delay: calc(var(--i) * 45ms + 60ms);
  transition: border-color .25s, background-color .25s;
}
.m-menu .m-cta:hover { border-color: var(--text-3); background: var(--surface); }

@keyframes m-in {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: none; }
}
.menu-enter-active, .menu-leave-active { transition: opacity .3s var(--ease); }
.menu-enter-from, .menu-leave-to { opacity: 0; }

@media (max-width: 900px) {
  .nav-links, .nav-cta { display: none; }
  .burger { display: block; }
  .nav-right { gap: .75rem; }
}
</style>
