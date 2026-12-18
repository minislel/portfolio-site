<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import PcbTraces from './PcbTraces.vue';
import { useLocale } from '../utils/useLocale.js';
import { prefersReducedMotion } from '../utils/reveal.js';
import avatar1 from '../assets/avatar_1.webp';
import avatar2 from '../assets/avatar_2.webp';
import avatar3 from '../assets/avatar_3.webp';
import avatarEaster from '../assets/avatar_easter.gif';

const { t, locale, uiLocale } = useLocale();

// ── Name, split for the letter-by-letter entrance ──────────────────────
const nameLines = ['Marcin', 'Świderski'];

// ── Photos: random on load, click to flip through ──────────────────────
const photos = [
  { src: avatar1, pos: 'center 22%' },
  { src: avatar2, pos: 'center 62%' },
  { src: avatar3, pos: 'center 28%' },
];
const photoIndex = ref(0);
const easter = ref(false);
const photo = computed(() => (easter.value ? { src: avatarEaster, pos: 'center 30%' } : photos[photoIndex.value]));
const flipping = ref(false);

function nextPhoto() {
  if (flipping.value) return;
  flipping.value = true;
  setTimeout(() => {
    easter.value = false;
    photoIndex.value = (photoIndex.value + 1) % photos.length;
  }, 220);
  setTimeout(() => { flipping.value = false; }, 520);
}

// ── Typewriter ──────────────────────────────────────────────────────────
const phrasesPL = ['stabilne rozwiązania .NET', 'szybkie REST API', 'dockerowe kontenery', 'czysty, działający kod', 'działające mikroserwisy', 'wyniki, a nie wymówki.'];
const phrasesEN = ['solid .NET solutions', 'fast REST APIs', 'Docker containers', 'clean, working code', 'working microservices', 'results, not excuses.'];
const typed = ref('');
const cursorIdle = ref(false);
let pi = 0, ci = 0, deleting = false, twTimer = null;

const phrases = () => (locale.value === 'en' ? phrasesEN : phrasesPL);

function typeStep() {
  const cur = phrases()[pi];
  if (!deleting) {
    cursorIdle.value = false;
    ci++;
    typed.value = cur.slice(0, ci);
    if (ci === cur.length) {
      cursorIdle.value = true;
      twTimer = setTimeout(() => { deleting = true; typeStep(); }, 1900);
      return;
    }
  } else {
    ci--;
    typed.value = cur.slice(0, ci);
    if (ci === 0) {
      deleting = false;
      pi = (pi + 1) % phrases().length;
      twTimer = setTimeout(typeStep, 320);
      return;
    }
  }
  twTimer = setTimeout(typeStep, deleting ? 28 : 58);
}

function startTypewriter(delay) {
  clearTimeout(twTimer);
  pi = 0; ci = 0; deleting = false;
  if (prefersReducedMotion()) {
    typed.value = phrases()[0];
    cursorIdle.value = true;
    return;
  }
  typed.value = '';
  twTimer = setTimeout(typeStep, delay);
}
watch(locale, () => startTypewriter(250));
// language switch started: backspace the phrase together with the rest of the page
watch(uiLocale, (v) => {
  if (v === locale.value || prefersReducedMotion()) return;
  clearTimeout(twTimer);
  cursorIdle.value = false;
  const erase = () => {
    if (ci <= 0) return;
    ci--;
    typed.value = typed.value.slice(0, ci);
    twTimer = setTimeout(erase, 18);
  };
  ci = typed.value.length;
  erase();
});

onMounted(() => {
  const params = new URLSearchParams(window.location.search);
  if (params.has('easter') || params.has('gif') || Math.floor(Math.random() * 10000) === 0) {
    easter.value = true;
  } else {
    photoIndex.value = Math.floor(Math.random() * photos.length);
  }
  startTypewriter(1300);
});

onUnmounted(() => {
  clearTimeout(twTimer);
});

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
</script>

<template>
  <section id="top" class="hero tone-blue">
    <PcbTraces />

    <div class="hero-inner wrap">
      <div class="hero-copy">
        <h1 class="hero-name" :aria-label="nameLines.join(' ')">
          <span v-for="(line, li) in nameLines" :key="line" class="line" aria-hidden="true">
            <span
              v-for="(ch, i) in line"
              :key="i"
              class="ch hdr"
              :style="{ '--i': i + li * 6 }"
            >{{ ch }}</span>
          </span>
        </h1>

        <p class="hero-role">
          {{ t('Backend developer .NET. Buduję API, kontenery i własną infrastrukturę.', '.NET backend developer. I build APIs, containers and my own infrastructure.') }}
        </p>

        <p class="hero-type">
          <span>{{ t('Kiedyś dowoziłem jedzenie, teraz dowożę', 'I used to deliver food, now I deliver') }}</span>
          <span class="tw mono">
            <span class="tw-text">{{ typed }}</span><span :class="['tw-cursor', { idle: cursorIdle }]" aria-hidden="true"></span>
          </span>
        </p>

        <div class="hero-actions">
          <a href="#projekty" class="btn btn-primary" @click.prevent="scrollTo('projekty')">
            {{ t('Zobacz projekty', 'See projects') }}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
          <a href="/CV_Marcin_Swiderski.pdf" download="CV_Marcin_Swiderski.pdf" class="btn btn-ghost">
            <span class="hdr">{{ t('Pobierz CV', 'Download CV') }}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12M6 10l6 6 6-6M5 20h14" /></svg>
          </a>
        </div>
      </div>

      <figure class="hero-photo">
        <button
          class="photo-frame"
          :class="{ flipping }"
          :aria-label="t('Pokaż inne zdjęcie', 'Show another photo')"
          @click="nextPhoto"
        >
          <img :src="photo.src" alt="Marcin Świderski" :style="{ objectPosition: photo.pos }" width="800" height="800" fetchpriority="high" />
        </button>
        <figcaption class="mono">
          <span>{{ easter ? '?/3' : `${photoIndex + 1}/3` }}</span>
          <span class="cap-hint">{{ t('kliknij zdjęcie, żeby zmienić', 'click the photo to switch') }}</span>
        </figcaption>
      </figure>
    </div>

    <a href="#o-mnie" class="hero-scroll mono" @click.prevent="scrollTo('o-mnie')">
      <span class="rail" aria-hidden="true"><span></span></span>
      {{ t('przewiń', 'scroll') }}
    </a>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding: calc(var(--nav-h) + 3rem) 0 6rem;
  overflow: hidden;
}

.hero-inner {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.8fr);
  gap: clamp(2rem, 6vw, 5rem);
  align-items: center;
}

.hero-name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(3.4rem, 10.5vw, 8.4rem);
  line-height: .9;
  letter-spacing: -0.05em;
  margin-left: -0.04em;
  color: #fff;
}
/* top padding keeps the accent of Ś inside the clipped box */
.line { display: block; overflow: hidden; padding: .1em 0 .06em; margin-top: -.1em; }
.ch {
  display: inline-block;
  transform: translateY(115%);
  animation: rise .95s var(--ease-out) both;
  animation-delay: calc(var(--i) * 32ms + 180ms);
}
@keyframes rise { to { transform: none; } }

.hero-role {
  margin-top: 2rem;
  max-width: 34ch;
  font-size: clamp(1.1rem, 1.8vw, 1.3rem);
  color: #fff;
  animation: fade-up .9s var(--ease-out) both .75s;
}

.hero-type {
  margin-top: .75rem;
  color: var(--text-2);
  font-size: 1.02rem;
  min-height: 3.3em;
  animation: fade-up .9s var(--ease-out) both .85s;
}
.tw { display: inline; color: var(--accent); margin-left: .35em; }
.tw-cursor {
  display: inline-block;
  width: .6em;
  height: 1.1em;
  margin-left: 2px;
  vertical-align: -0.18em;
  background: var(--accent);
}
.tw-cursor.idle { animation: blink 1s steps(1) infinite; }

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: .85rem;
  margin-top: 2.25rem;
  animation: fade-up .9s var(--ease-out) both .95s;
}

/* HDR: the icon has to match its label, so it is cut out of the same white */
@media screen and (dynamic-range: high) and (forced-colors: none) {
  .btn-ghost svg {
    --cut: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 4v12M6 10l6 6 6-6M5 20h14'/%3E%3C/svg%3E");
    background: #fff var(--hdr-white) center / cover no-repeat;
    -webkit-mask: var(--cut) center / contain no-repeat;
    mask: var(--cut) center / contain no-repeat;
  }
  .btn-ghost svg path { visibility: hidden; }
}

/* Photo */
.hero-photo {
  justify-self: end;
  width: 100%;
  max-width: 380px;
  animation: photo-in 1.2s var(--ease-out) both .45s;
}
.photo-frame {
  display: block;
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  border-radius: var(--r-lg);
  cursor: pointer;
  isolation: isolate;
}
.photo-frame::before {
  /* offset outline that slides on hover */
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--accent);
  border-radius: var(--r-lg);
  transform: translate(14px, 14px);
  transition: transform .6s var(--ease-out);
  z-index: -1;
}
.photo-frame:hover::before { transform: translate(8px, 8px); }
.photo-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--r-lg);
  background: var(--surface);
  filter: grayscale(.15) contrast(1.02);
  transition: filter .5s var(--ease), transform .5s var(--ease-out), clip-path .5s var(--ease-out);
  clip-path: inset(0 0 0 0 round var(--r-lg));
}
.photo-frame:hover img { filter: none; }
.photo-frame.flipping img { clip-path: inset(0 0 100% 0 round var(--r-lg)); transition-duration: .22s; }

figcaption {
  display: flex;
  justify-content: space-between;
  margin-top: 1.4rem;
  font-size: .76rem;
  color: var(--text-3);
}

/* Scroll cue */
.hero-scroll {
  position: absolute;
  left: max(var(--gutter), calc((100vw - var(--wrap)) / 2));
  bottom: 1.75rem;
  display: flex;
  align-items: center;
  gap: .75rem;
  font-size: .76rem;
  color: var(--text-3);
  animation: fade-up .9s var(--ease-out) both 1.3s;
}
.hero-scroll:hover { color: var(--text-2); }
.rail { width: 1px; height: 36px; background: var(--line-2); position: relative; overflow: hidden; }
.rail span {
  position: absolute; left: 0; top: 0;
  width: 1px; height: 12px;
  background: var(--accent);
  animation: drip 1.8s var(--ease) infinite;
}
@keyframes drip {
  from { transform: translateY(-12px); }
  to { transform: translateY(36px); }
}

@keyframes fade-up {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: none; }
}
@keyframes photo-in {
  from { opacity: 0; transform: translateY(24px) scale(.98); }
  to { opacity: 1; transform: none; }
}

@media (max-width: 860px) {
  .hero { align-items: flex-start; padding-top: calc(var(--nav-h) + 2.25rem); }
  .hero-inner { grid-template-columns: 1fr; }
  .hero-photo { order: -1; justify-self: start; width: calc(100% - 10px); max-width: 320px; }
  .photo-frame { aspect-ratio: 1; }
  .photo-frame::before { transform: translate(8px, 8px); }
  figcaption { margin-top: 1rem; }
  .cap-hint { display: none; }
  .hero-role { margin-top: 1.5rem; }
}
@media (max-width: 480px) {
  .hero-actions .btn { flex: 1 1 100%; justify-content: center; }
  .hero-scroll { display: none; }
}
</style>
