<script setup>
// Sun / moon theme switch. Click: the one in the sky sets behind the horizon, the
// other rises, while the palette eases over THEME_MS (style.css does the colours).
// Desktop: big, peeking from behind the photos; the horizon is the bottom edge of the
// hero. Mobile (mini): next to the name, with its own little horizon line.
import { ref, useId, onMounted, onUnmounted } from 'vue';
import { useTheme, THEME_MS } from '../utils/useTheme.js';
import { useLocale } from '../utils/useLocale.js';

const props = defineProps({ mini: Boolean });
const { theme, setTheme } = useTheme();
const { t } = useLocale();

const sun = ref(null);
const moon = ref(null);
const maskId = `moon-${useId()}`;
let anims = [];

function toggle() {
  setTheme(theme.value === 'dark' ? 'light' : 'dark');
}

// how far down a body has to travel to be fully below the horizon
function drop(el) {
  if (props.mini) return el.parentElement.offsetHeight + 4;
  const hero = el.closest('.hero');
  if (!hero) return 600;
  return Math.round(hero.getBoundingClientRect().bottom - el.getBoundingClientRect().top + 8);
}

function play(next) {
  anims.forEach((a) => a.cancel());
  anims = [];
  if (!sun.value || !moon.value || !sun.value.animate) return;
  const out = next === 'light' ? moon.value : sun.value;
  const inn = next === 'light' ? sun.value : moon.value;
  const half = THEME_MS / 2;
  const dx = props.mini ? 0 : 36;
  // setting: accelerates down and drifts right
  anims.push(out.animate(
    [{ transform: 'translate(0, 0)', opacity: 1 }, { transform: `translate(${dx}px, ${drop(out)}px)`, opacity: 1 }],
    { duration: half, easing: 'cubic-bezier(.5, 0, .9, .5)', fill: 'forwards' },
  ));
  // rising: comes up from the left of where it will stop, slowing down
  anims.push(inn.animate(
    [{ transform: `translate(${-dx}px, ${drop(inn)}px)`, opacity: 1 }, { transform: 'translate(0, 0)', opacity: 1 }],
    { duration: half, delay: half, easing: 'cubic-bezier(.1, .5, .5, 1)', fill: 'backwards' },
  ));
  Promise.all(anims.map((a) => a.finished))
    .then(() => { anims.forEach((a) => a.cancel()); anims = []; })
    .catch(() => {});
}

function onTheme(e) {
  if (e.detail.animate) play(e.detail.theme);
}
onMounted(() => window.addEventListener('portfolio-theme', onTheme));
onUnmounted(() => {
  window.removeEventListener('portfolio-theme', onTheme);
  anims.forEach((a) => a.cancel());
});
</script>

<template>
  <button
    type="button"
    :class="['sky', mini ? 'sky-mini' : 'sky-big']"
    :aria-label="theme === 'dark' ? t('Włącz jasny motyw', 'Switch to light theme') : t('Włącz ciemny motyw', 'Switch to dark theme')"
    :title="theme === 'dark' ? t('Jasny motyw', 'Light theme') : t('Ciemny motyw', 'Dark theme')"
    @click="toggle"
  >
    <span class="sky-box">
      <svg ref="sun" class="body sun" viewBox="0 0 64 64" aria-hidden="true">
        <g class="rays">
          <line v-for="i in 8" :key="i" x1="32" y1="4" x2="32" y2="12" :transform="`rotate(${(i - 1) * 45} 32 32)`" />
        </g>
        <circle cx="32" cy="32" r="13" />
      </svg>
      <svg ref="moon" class="body moon" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <mask :id="maskId">
            <rect width="64" height="64" fill="#fff" />
            <circle cx="40" cy="24" r="15.5" fill="#000" />
          </mask>
        </defs>
        <g :mask="`url(#${maskId})`">
          <circle cx="32" cy="32" r="17" />
          <circle class="crater" cx="24" cy="38" r="3" />
          <circle class="crater" cx="30" cy="45" r="1.8" />
        </g>
      </svg>
    </span>
  </button>
</template>

<style scoped>
.sky {
  display: block;
  padding: 0;
  cursor: pointer;
  border-radius: 50%;
}
.sky:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
.sky-box { position: relative; display: block; width: 100%; height: 100%; }

.body {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}
/* only the body of the current theme is in the sky */
html[data-theme='light'] .moon,
html:not([data-theme='light']) .sun { opacity: 0; }

.sun circle { fill: #f2a91c; }
.sun line { stroke: #f2a91c; stroke-width: 3.5; stroke-linecap: round; }
.rays { transform-origin: 32px 32px; transition: transform .6s var(--ease-out); }
.moon circle { fill: #e6e3d6; }
.moon .crater { fill: #c9c5b4; }
.moon { transition: rotate .6s var(--ease-out); }

@media (hover: hover) {
  .sky:hover .rays { transform: rotate(22.5deg); }
  .sky:hover .moon { rotate: -12deg; }
}

/* desktop: peeks out from behind the top-right corner of the photos */
.sky-big {
  position: absolute;
  top: -44px;
  right: -42px;
  width: 76px;
  height: 76px;
  z-index: 0;
}

/* mobile: small, right of the first line of the name, with its own horizon */
.sky-mini {
  position: absolute;
  top: .1em;
  right: 0;
  width: 46px;
  height: 42px;
  border-radius: 0;
}
.sky-mini .sky-box {
  overflow: hidden;
  border-bottom: 1.5px solid var(--line-2);
}
.sky-mini .body {
  inset: auto;
  left: 5px;
  bottom: 3px;
  width: 36px;
  height: 36px;
}

.sky-big { display: none; }
@media (min-width: 861px) {
  .sky-big { display: block; }
  .sky-mini { display: none; }
}
</style>
