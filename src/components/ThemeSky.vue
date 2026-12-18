<script setup>
// Sun / moon theme switch.
// Desktop: a layer over the whole hero. The body rests just above the top-left corner of
// the photos; on click it sets along an arc to the right edge of the hero and the other
// one rises from the left, crossing behind the name, like the real sky (east to west).
// The bottom edge of the hero is the horizon. The palette eases at the same time (style.css).
// Mobile (mini): small, next to the name, setting and rising behind its own little horizon.
import { ref, useId, onMounted, onUnmounted } from 'vue';
import { useTheme, THEME_MS } from '../utils/useTheme.js';
import { useLocale } from '../utils/useLocale.js';

const props = defineProps({ mini: Boolean });
const { theme, setTheme } = useTheme();
const { t } = useLocale();

const btn = ref(null);
const sun = ref(null);
const moon = ref(null);
const maskId = `moon-${useId()}`;
const rest = ref(null); // desktop resting point inside the hero: { x, y }
let anims = [];

function toggle() {
  setTheme(theme.value === 'dark' ? 'light' : 'dark');
}

// ── desktop placement ───────────────────────────────────────────────────
const SIZE = 136;
function hero() { return btn.value?.closest('.hero'); }
function place() {
  if (props.mini) return;
  const h = hero();
  const stack = h?.querySelector('.photo-stack');
  if (!h || !stack || !stack.offsetWidth) return;
  // layout offsets, not bounding rects: they ignore the photos' entrance transforms, so one
  // measurement is right from the start
  let x = 0, y = 0;
  for (let el = stack; el && el !== h; el = el.offsetParent) { x += el.offsetLeft; y += el.offsetTop; }
  rest.value = {
    // mostly clear of the fanned photos, only its lower-right edge tucked behind them
    x: Math.round(x - SIZE * 0.48),
    y: Math.round(Math.max(SIZE / 2 + 6, y + SIZE * 0.02)),
  };
}
// measure just after a frame has been painted, when layout is clean and reading it is free
// (reading it while other code has pending DOM changes forces an extra layout)
let queued = false;
function placeSoon() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => setTimeout(() => { queued = false; place(); }, 0));
}

// the arc: a parabola through both horizon points and the resting point
function sky() {
  const h = hero();
  const W = h.offsetWidth;
  const H = h.offsetHeight;
  const x0 = W * 0.06;
  const x1 = W * 0.94;
  const xc = (x0 + x1) / 2;
  const yH = H + SIZE / 2 + 6; // fully below the horizon
  const { x: xr, y: yr } = rest.value;
  const a = (yH - yr) / ((x0 - xc) ** 2 - (xr - xc) ** 2 || 1);
  const k = yr - a * (xr - xc) ** 2;
  return { x0, x1, xr, yr, y: (x) => a * (x - xc) ** 2 + k };
}

function arcFrames(from, to, ease, s) {
  const out = [];
  const N = 36;
  for (let i = 0; i <= N; i++) {
    const tt = i / N;
    const x = from + (to - from) * ease(tt);
    out.push({ offset: tt, transform: `translate(${(x - s.xr).toFixed(1)}px, ${(s.y(x) - s.yr).toFixed(1)}px)`, opacity: 1 });
  }
  return out;
}
const easeIn = (x) => 1 - Math.cos((x * Math.PI) / 2);
const easeOut = (x) => Math.sin((x * Math.PI) / 2);

function play(next) {
  anims.forEach((a) => a.cancel());
  anims = [];
  if (!sun.value || !moon.value || !sun.value.animate) return;
  const out = next === 'light' ? moon.value : sun.value;
  const inn = next === 'light' ? sun.value : moon.value;
  const SET = THEME_MS * 0.53;
  const RISE_AT = THEME_MS * 0.34;

  if (props.mini || !rest.value || !hero()) {
    const d = (props.mini ? out.parentElement.offsetHeight : 200) + 4;
    anims.push(out.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(0, ${d}px)`, opacity: 1 }],
      { duration: THEME_MS / 2, easing: 'cubic-bezier(.5,0,.9,.5)', fill: 'forwards' }));
    anims.push(inn.animate([{ transform: `translate(0, ${d}px)`, opacity: 1 }, { transform: 'translate(0,0)', opacity: 1 }],
      { duration: THEME_MS / 2, delay: THEME_MS / 2, easing: 'cubic-bezier(.1,.5,.5,1)', fill: 'backwards' }));
  } else {
    const s = sky();
    // west: from where it rests down to the right edge
    anims.push(out.animate(arcFrames(s.xr, s.x1, easeIn, s), { duration: SET, fill: 'forwards' }));
    // east: up from the left edge, over the top, back to the resting point
    anims.push(inn.animate(arcFrames(s.x0, s.xr, easeOut, s), { duration: THEME_MS - RISE_AT, delay: RISE_AT, fill: 'backwards' }));
  }
  Promise.all(anims.map((a) => a.finished))
    .then(() => { anims.forEach((a) => a.cancel()); anims = []; })
    .catch(() => {});
}

function onTheme(e) {
  if (e.detail.animate) play(e.detail.theme);
}

let ro = null;
onMounted(() => {
  window.addEventListener('portfolio-theme', onTheme);
  if (!props.mini) {
    // the observers fire once right after the first layout, and again on any resize
    ro = new ResizeObserver(placeSoon);
    const h = hero();
    if (h) {
      ro.observe(h);
      const stack = h.querySelector('.photo-stack');
      if (stack) ro.observe(stack);
    }
  }
});
onUnmounted(() => {
  window.removeEventListener('portfolio-theme', onTheme);
  ro?.disconnect();
  anims.forEach((a) => a.cancel());
});
</script>

<template>
  <button
    ref="btn"
    type="button"
    :class="['sky', mini ? 'sky-mini' : 'sky-big', { placed: mini || rest }]"
    :style="!mini && rest ? { left: rest.x + 'px', top: rest.y + 'px' } : null"
    :aria-label="theme === 'dark' ? t('Włącz jasny motyw', 'Switch to light theme') : t('Włącz ciemny motyw', 'Switch to dark theme')"
    :title="theme === 'dark' ? t('Jasny motyw', 'Light theme') : t('Ciemny motyw', 'Dark theme')"
    @click="toggle"
  >
    <span class="sky-box">
      <svg ref="sun" class="body sun" viewBox="0 0 64 64" aria-hidden="true">
        <g class="rays">
          <line v-for="i in 8" :key="i" x1="32" y1="3" x2="32" y2="11" :transform="`rotate(${(i - 1) * 45} 32 32)`" />
        </g>
        <circle cx="32" cy="32" r="15" />
      </svg>
      <svg ref="moon" class="body moon" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <mask :id="maskId">
            <rect width="64" height="64" fill="#fff" />
            <circle cx="41" cy="23" r="16.5" fill="#000" />
          </mask>
        </defs>
        <g :mask="`url(#${maskId})`">
          <circle cx="32" cy="32" r="19" />
          <circle class="crater" cx="23" cy="38" r="3.2" />
          <circle class="crater" cx="30" cy="46" r="2" />
        </g>
      </svg>
    </span>
    <span class="sky-hint mono" aria-hidden="true">
      {{ theme === 'dark' ? t('kliknij księżyc', 'click the moon') : t('kliknij słońce', 'click the sun') }}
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
.sky-box {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
}

.body {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  transition: scale .45s var(--spring);
}
/* only the body of the current theme is in the sky */
html[data-theme='light'] .moon,
html:not([data-theme='light']) .sun { opacity: 0; }

.sun circle { fill: #f2a91c; }
.sun line { stroke: #f2a91c; stroke-width: 3.5; stroke-linecap: round; }
/* slow spin and a gentle float, so it reads as something alive you can poke */
.rays { transform-origin: 32px 32px; animation: spin 26s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.sky-big .sky-box { animation: bob 4.5s ease-in-out infinite; }
@keyframes bob { 50% { transform: translateY(-6px); } }
.moon circle { fill: #e6e3d6; }
.moon .crater { fill: #c9c5b4; }

@media (hover: hover) {
  .sky:hover .body { scale: 1.1; }
}

.sky-hint {
  position: absolute;
  white-space: nowrap;
  font-size: .8rem;
  color: var(--text-3);
  pointer-events: none;
  animation: hint-in .6s var(--ease-out) both 2.2s;
}
@keyframes hint-in { from { opacity: 0; } }

/* desktop: placed by JS just above the top-left corner of the photos; the hint sits to
   its left, in the gap between the name and the photos */
.sky-big {
  position: absolute;
  width: 136px;
  height: 136px;
  margin: -68px 0 0 -68px;
  visibility: hidden;
  pointer-events: auto;
}
.sky-big.placed { visibility: visible; }
.sky-big .sky-hint { right: 100%; top: 50%; margin: -.6em 4px 0 0; }
.sky-big .sky-hint::after { content: ' →'; }

/* mobile: right of the first line of the name, with its own horizon */
.sky-mini {
  position: absolute;
  top: 0;
  right: 0;
  width: 74px;
  height: 68px;
  border-radius: 0;
}
.sky-mini .sky-box {
  overflow: hidden;
  border-bottom: 1.5px solid var(--line-2);
}
.sky-mini .body {
  inset: auto;
  left: 6px;
  bottom: 3px;
  width: 62px;
  height: 62px;
}
.sky-mini .sky-hint {
  right: 0;
  top: 100%;
  width: 74px;
  margin-top: 5px;
  font-size: .66rem;
  line-height: 1.25;
  white-space: normal;
  text-align: center; /* two short lines under the box, clear of the name */
}
.sky-mini .sky-hint::before { content: '↑'; display: block; }

.sky-big { display: none; }
@media (min-width: 861px) {
  .sky-big { display: block; }
  .sky-mini { display: none; }
}
</style>
