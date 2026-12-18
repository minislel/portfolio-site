<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import PcbTraces from './PcbTraces.vue';
import ThemeSky from './ThemeSky.vue';
import { useLocale } from '../utils/useLocale.js';
import { EMAIL, GITHUB, LINKEDIN, ICONS } from '../utils/contact.js';

const links = [
  { label: 'GitHub', value: 'minislel', href: GITHUB, icon: ICONS.github, ext: true },
  { label: 'LinkedIn', value: 'minislel', href: LINKEDIN, icon: ICONS.linkedin, ext: true },
  { label: 'E-mail', value: EMAIL, href: 'mailto:' + EMAIL, icon: ICONS.mail, copy: true },
];

// small copy button next to the address; the address itself stays a mailto link
const copied = ref(false);
const copyFailed = ref(false);
let copiedTimer = null;
async function copyEmail() {
  clearTimeout(copiedTimer);
  try {
    await navigator.clipboard.writeText(EMAIL);
    copied.value = true;
    copyFailed.value = false;
  } catch {
    copyFailed.value = true;
  }
  copiedTimer = setTimeout(() => { copied.value = false; copyFailed.value = false; }, 2000);
}
import { prefersReducedMotion } from '../utils/reveal.js';
import avatar1 from '../assets/avatar_1.webp';
import avatar2 from '../assets/avatar_2.webp';
import avatar3 from '../assets/avatar_3.webp';
import avatar1s from '../assets/avatar_1-480.webp';
import avatar1m from '../assets/avatar_1-640.webp';
import avatar2s from '../assets/avatar_2-480.webp';
import avatar2m from '../assets/avatar_2-640.webp';
import avatar3s from '../assets/avatar_3-480.webp';
import avatar3m from '../assets/avatar_3-640.webp';
import avatarEaster from '../assets/avatar_easter.gif';

const { t, locale } = useLocale();

// ── Name, split for the letter-by-letter entrance ──────────────────────
const nameLines = ['Marcin', 'Świderski'];

// ── Photos: random on load, click to flip through ──────────────────────
const photos = [
  { src: avatar1, set: `${avatar1s} 480w, ${avatar1m} 640w, ${avatar1} 800w`, pos: 'center 22%' },
  { src: avatar2, set: `${avatar2s} 480w, ${avatar2m} 640w, ${avatar2} 800w`, pos: 'center 62%' },
  { src: avatar3, set: `${avatar3s} 480w, ${avatar3m} 640w, ${avatar3} 800w`, pos: 'center 28%' },
];
// the photos lie in a small fan; order[0] is the one on top
const order = ref([0, 1, 2]);
const easter = ref(false);
const leaving = ref(null);
const photoIndex = computed(() => order.value[0]);
const posOf = (i) => order.value.indexOf(i);
const easterOn = (i) => easter.value && posOf(i) === 0;

// click: the top photo slides off to the side, then tucks in at the back
function nextPhoto() {
  if (leaving.value !== null) return;
  const top = order.value[0];
  const tuck = () => {
    easter.value = false;
    order.value = [...order.value.slice(1), top];
    leaving.value = null;
  };
  if (prefersReducedMotion()) return tuck();
  leaving.value = top;
  setTimeout(tuck, 260);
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
// language switch: backspace the current phrase, then start over in the new language
watch(locale, () => {
  clearTimeout(twTimer);
  if (prefersReducedMotion()) return startTypewriter(0);
  cursorIdle.value = false;
  const erase = () => {
    if (!typed.value) return startTypewriter(120);
    typed.value = typed.value.slice(0, -1);
    twTimer = setTimeout(erase, 18);
  };
  erase();
});

onMounted(() => {
  const params = new URLSearchParams(window.location.search);
  if (params.has('easter') || params.has('gif') || Math.floor(Math.random() * 10000) === 0) {
    easter.value = true;
  } else {
    const s = Math.floor(Math.random() * photos.length);
    order.value = photos.map((_, k) => (s + k) % photos.length);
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
    <ThemeSky />

    <div class="hero-inner wrap">
      <div class="hero-copy">
        <p class="hero-loc mono">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
          {{ t('Kraków, Polska', 'Kraków, Poland') }}
        </p>
        <div class="name-row">
        <ThemeSky mini />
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
        </div>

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
          <div id="kontakt" class="hero-links">
            <div v-for="l in links" :key="l.label" class="icon-btn">
              <span class="ib-box">
                <a
                  class="ib-link"
                  :href="l.href"
                  :target="l.ext ? '_blank' : null"
                  :rel="l.ext ? 'noopener noreferrer' : null"
                  :aria-label="`${l.label} ${l.value}`"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="l.icon"></svg>
                  <span class="ib-txt" aria-hidden="true"><b>{{ l.label }}</b><span class="ib-val mono">{{ l.value }}</span></span>
                </a>
                <span v-if="l.copy" class="ib-extra">
                  <button
                    type="button"
                    class="ib-copy mono"
                    :class="{ 'is-copied': copied, 'is-failed': copyFailed }"
                    :aria-label="t('Skopiuj adres e-mail', 'Copy e-mail address')"
                    @click="copyEmail"
                  >
                    <span class="k">{{ t('kopiuj', 'copy') }}</span>
                    <span class="d">{{ copyFailed ? t('nie wyszło', 'failed') : t('skopiowano', 'copied') }}</span>
                  </button>
                </span>
              </span>
            </div>
            <span class="sr-only" aria-live="polite">{{ copied ? t('Skopiowano adres e-mail', 'E-mail address copied') : '' }}</span>
          </div>
        </div>
      </div>

      <figure class="hero-photo">
        <button
          class="photo-stack"
          :aria-label="t('Pokaż inne zdjęcie', 'Show another photo')"
          @click="nextPhoto"
        >
          <span
            v-for="(p, i) in photos"
            :key="i"
            :class="['card', 'pos-' + posOf(i), { leaving: leaving === i }]"
          >
            <img
              :src="easterOn(i) ? avatarEaster : p.src"
              :srcset="easterOn(i) ? undefined : p.set"
              sizes="(max-width: 860px) min(calc(100vw - 20px), 500px), 420px"
              :alt="posOf(i) === 0 ? 'Marcin Świderski' : ''"
              :style="{ objectPosition: easterOn(i) ? 'center 30%' : p.pos }"
              width="800"
              height="800"
              :fetchpriority="posOf(i) === 0 ? 'high' : 'low'"
              decoding="async"
            />
          </span>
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
  /* the board the PCB traces sit on: page colour at night, light green by day */
  background: var(--pcb-board);
}
/* the horizon the sun and moon set behind */
.hero::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 1px;
  background: var(--line-2);
}

.hero-inner {
  position: relative;
  z-index: 1; /* in front of the sun and moon, which pass behind the name and photos */
  pointer-events: none; /* ...but let clicks through the gaps to them */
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
  color: var(--text-max);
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
  color: var(--text-max);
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
/* GitHub, LinkedIn, e-mail: square icon buttons that slide open on hover to show the
   handle. The 0fr -> 1fr grid columns are what let the width animate to its content.
   The gap between them is padding of the hover target itself, so moving the mouse from
   one to the next never passes over dead space and nothing folds up on the way. */
/* own row under the main buttons: an open e-mail tile is too wide to sit next to them */
.hero-links { display: flex; align-items: center; flex-basis: 100%; }
.icon-btn { display: flex; flex: none; padding-right: .5rem; }
.icon-btn:last-of-type { padding-right: 0; }
.ib-box {
  display: inline-grid;
  grid-template-columns: auto 0fr;
  align-items: center;
  height: 48px;
  border: 1px solid var(--line-2);
  border-radius: var(--r);
  color: var(--text-2);
  transition: grid-template-columns .4s var(--ease-out), color .25s, border-color .25s, background-color .25s;
}
.ib-link {
  display: grid;
  grid-template-columns: 20px 0fr;
  align-items: center;
  column-gap: 0;
  height: 100%;
  padding: 0 13px;
  border-radius: inherit;
  transition: grid-template-columns .4s var(--ease-out), column-gap .4s var(--ease-out), padding .4s var(--ease-out), transform .25s var(--ease);
}
.ib-link svg { width: 20px; height: 20px; }
.ib-link:active { transform: translateY(1px); }
.ib-link:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.ib-txt {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  line-height: 1.2;
}
.ib-txt b { font-size: .84rem; font-weight: 600; color: var(--text); }
.ib-val { font-size: .72rem; color: var(--text-3); }
.ib-txt > * { overflow: hidden; text-overflow: ellipsis; }

/* the small copy button lives in its own collapsing column at the end of the e-mail tile */
.ib-extra { min-width: 0; overflow: hidden; }
.ib-copy {
  display: grid;
  margin-right: 10px;
  padding: .22rem .45rem;
  border: 1px solid var(--line-2);
  border-radius: var(--r-sm);
  font-size: .68rem;
  color: var(--text-2);
  white-space: nowrap;
  transition: color .2s, border-color .2s;
}
.ib-copy > * { grid-area: 1 / 1; transition: opacity .2s, transform .25s var(--ease-out); }
.ib-copy .d { opacity: 0; transform: translateY(60%); }
.ib-copy.is-copied, .ib-copy.is-failed { border-color: currentColor; }
.ib-copy.is-copied { color: var(--green); }
.ib-copy.is-failed { color: var(--yellow); }
.ib-copy.is-copied .k, .ib-copy.is-failed .k { opacity: 0; transform: translateY(-60%); }
.ib-copy.is-copied .d, .ib-copy.is-failed .d { opacity: 1; transform: none; }
.ib-copy:hover:not(.is-copied):not(.is-failed) { color: var(--accent); border-color: var(--accent); }
.ib-copy:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

@media (hover: hover) {
  .icon-btn:hover .ib-box, .icon-btn:focus-within .ib-box {
    grid-template-columns: auto 1fr;
    color: var(--accent);
    border-color: var(--text-3);
    background: var(--surface);
  }
  .icon-btn:hover .ib-link, .icon-btn:focus-within .ib-link {
    grid-template-columns: 20px 1fr;
    column-gap: .65rem;
    padding-right: 16px;
  }
}
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }


/* where you are, above the name: the first thing a recruiter needs after who */
.hero-loc {
  display: flex;
  align-items: center;
  gap: .45rem;
  margin-bottom: 1.1rem;
  font-size: .86rem;
  color: var(--text-2);
  animation: fade-up .9s var(--ease-out) both .1s;
}
.hero-loc svg { width: 16px; height: 16px; color: var(--accent); flex: none; }

/* HDR: the icon has to match its label, so it is cut out of the same white */
@media screen and (dynamic-range: high) and (forced-colors: none) {
  html:not([data-theme='light']) .btn-ghost svg {
    --cut: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 4v12M6 10l6 6 6-6M5 20h14'/%3E%3C/svg%3E");
    background: #fff var(--hdr-white) center / cover no-repeat;
    -webkit-mask: var(--cut) center / contain no-repeat;
    mask: var(--cut) center / contain no-repeat;
  }
  html:not([data-theme='light']) .btn-ghost svg path { visibility: hidden; }
}

.name-row { position: relative; }
.hero-inner > * { pointer-events: auto; }

/* Photo */
.hero-photo {
  position: relative;
  justify-self: end;
  width: 100%;
  max-width: 380px;
  animation: photo-in 1.2s var(--ease-out) both .45s;
}
.photo-stack {
  display: block;
  position: relative;
  z-index: 1; /* above the sun, which sets behind the photos */
  width: 100%;
  aspect-ratio: 4 / 5;
  border-radius: var(--r-lg);
  cursor: pointer;
  isolation: isolate;
}
.photo-stack::before {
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
.photo-stack:hover::before { transform: translate(8px, 8px); }

/* the fan: back photos only peek out a little */
.card {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: var(--r-lg);
  background: var(--surface);
  box-shadow: 0 16px 32px -20px rgba(0, 0, 0, .9);
  transform-origin: 50% 100%;
  transition: transform .6s var(--ease-out), filter .45s var(--ease);
}
.card img { width: 100%; height: 100%; object-fit: cover; }
.pos-0 { z-index: 3; filter: grayscale(.15) contrast(1.02); }
.pos-1 { z-index: 2; transform: rotate(-3deg) translateX(-3%); filter: brightness(.5) grayscale(.4); }
.pos-2 { z-index: 1; transform: rotate(3.5deg) translateX(3.5%); filter: brightness(.38) grayscale(.5); }
@media (hover: hover) {
  .photo-stack:hover .pos-0 { transform: translateY(-1.5%); filter: none; }
  .photo-stack:hover .pos-1 { transform: rotate(-7deg) translate(-9%, -1%); filter: brightness(.65) grayscale(.3); }
  .photo-stack:hover .pos-2 { transform: rotate(7deg) translate(10%, -1.5%); filter: brightness(.5) grayscale(.4); }
}
/* top photo on its way to the back: off to the side first, still on top
   (the extra class beats the hover rules above) */
.photo-stack .card.leaving {
  z-index: 4;
  transform: translate(62%, -3%) rotate(11deg);
  transition-duration: .26s;
  transition-timing-function: cubic-bezier(.4, 0, 1, 1);
}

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
  /* full width minus room for the fan and the offset outline, centred */
  .hero-photo { order: -1; justify-self: center; width: calc(100% - 20px); max-width: 480px; }
  .photo-stack { aspect-ratio: 1; }
  .photo-stack::before { transform: translate(8px, 8px); }
  /* tighter fan, so the back photos are not cut off by the screen edge */
  .pos-1 { transform: rotate(-2deg) translateX(-1%); }
  .pos-2 { transform: rotate(2.5deg) translateX(2%); }
  figcaption { margin-top: 1rem; }
  .cap-hint { display: none; }
  .hero-role { margin-top: 1.5rem; }
}
@media (max-width: 480px) {
  .hero-actions .btn { flex: 1 1 100%; justify-content: center; }
  .hero-links { flex: 1 1 100%; }
  /* phones: three equal tiles with the text always showing, cut to fit */
  .icon-btn { flex: 1; min-width: 0; }
  .ib-box { width: 100%; grid-template-columns: minmax(0, 1fr) 0fr; }
  .ib-link { grid-template-columns: 20px minmax(0, 1fr); column-gap: .5rem; padding: 0 10px; }
  .ib-extra { display: none; }
  .hero-scroll { display: none; }
}
</style>
