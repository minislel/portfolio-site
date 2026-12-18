<script setup>
import { computed } from 'vue';
import { useLocale } from '../utils/useLocale.js';
const { t, locale } = useLocale();

// set in vite.config.js at build time
const sha = __BUILD_SHA__;
const builtAt = new Date(__BUILD_DATE__);
const commitUrl = `https://github.com/minislel/portfolio-site/commit/${sha}`;

const ago = computed(() => {
  const s = (builtAt.getTime() - Date.now()) / 1000;
  if (!Number.isFinite(s)) return '';
  const rtf = new Intl.RelativeTimeFormat(locale.value, { numeric: 'auto' });
  const steps = [['year', 31536000], ['month', 2592000], ['day', 86400], ['hour', 3600], ['minute', 60]];
  for (const [unit, sec] of steps) {
    if (Math.abs(s) >= sec) return rtf.format(Math.round(s / sec), unit);
  }
  return rtf.format(0, 'minute');
});
function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
</script>

<template>
  <footer class="foot">
    <div class="wrap bottom">
      <span class="who">
        © {{ new Date().getFullYear() }} Marcin Świderski
        <span class="trailer mono" tabindex="0">
          Co-Authored-By: Claude
          <span class="tip" role="tooltip"><span class="hdr">{{ t('Większość commitów przeszła przez ten czat. Należało się.', 'Most commits went through that chat. Credit where it is due.') }}</span></span>
        </span>
      </span>
      <span class="stack">
        {{ t('Vue 3 + Vite · hostowane na moim HomeLabie', 'Vue 3 + Vite · hosted on my HomeLab') }}
        <a v-if="sha" class="build mono" :href="commitUrl" target="_blank" rel="noopener noreferrer" :title="builtAt.toLocaleString(locale)">
          build <b>{{ sha.slice(0, 7) }}</b> · {{ ago }}
        </a>
      </span>
      <button class="u-link" @click="toTop">{{ t('Na górę', 'Back to top') }} <span class="arr" aria-hidden="true">↑</span></button>
    </div>
  </footer>
</template>

<style scoped>
.foot {
  border-top: 1px solid var(--line);
  background: var(--bg-2);
  padding: 1.75rem 0 2rem;
  margin-top: clamp(2rem, 5vw, 4rem);
}
.bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: .75rem 2rem;
  font-size: .86rem;
  color: var(--text-3);
}
.who { display: flex; flex-direction: column; gap: .3rem; }
.trailer {
  position: relative;
  align-self: flex-start;
  font-size: .72rem;
  color: var(--text-3);
  transition: color .25s;
  cursor: default;
  outline: none;
}
.trailer:hover, .trailer:focus-visible { color: #d97757; }
.tip {
  position: absolute;
  left: 0;
  bottom: calc(100% + 10px);
  width: max-content;
  max-width: min(300px, 80vw);
  padding: .55rem .75rem;
  background: var(--surface-2);
  border: 1px solid var(--line-2);
  border-left: 2px solid #d97757;
  border-radius: var(--r-sm);
  font-family: var(--font-sans);
  font-size: .8rem;
  line-height: 1.45;
  color: var(--text);
  white-space: normal;
  opacity: 0;
  transform: translateY(4px);
  pointer-events: none;
  transition: opacity .2s var(--ease), transform .25s var(--ease-out);
  z-index: 5;
}
.trailer:hover .tip, .trailer:focus .tip { opacity: 1; transform: none; }
.stack { display: flex; flex-direction: column; gap: .3rem; }
.build { align-self: flex-start; font-size: .72rem; color: var(--text-3); transition: color .25s; }
.build b { font-weight: 500; color: var(--text-2); transition: color .25s; }
.build:hover, .build:hover b { color: var(--blue); }
.bottom .u-link { color: var(--text-2); font-size: .86rem; }
</style>
