<script setup>
import { useLocale } from '../utils/useLocale.js';
const { t } = useLocale();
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
          <span class="tip" role="tooltip">{{ t('Większość commitów przeszła przez ten czat. Należało się.', 'Most commits went through that chat. Credit where it is due.') }}</span>
        </span>
      </span>
      <span>{{ t('Vue 3 + Vite · hostowane na moim HomeLabie · Zbudowane od zera z Claude 🦾', 'Vue 3 + Vite · hosted on my HomeLab · Made from scratch with Claude 🦾') }}</span>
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
.bottom .u-link { color: var(--text-2); font-size: .86rem; }
</style>
