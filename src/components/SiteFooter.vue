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
        <span class="trailer mono" :title="t('Większość commitów przeszła przez ten czat. Należało się.', 'Most commits went through that chat. Credit where it is due.')">Co-Authored-By: Claude</span>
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
.trailer { font-size: .72rem; color: var(--text-3); opacity: .7; transition: opacity .25s, color .25s; cursor: default; }
.trailer:hover { opacity: 1; color: #d97757; }
.bottom .u-link { color: var(--text-2); font-size: .86rem; }
</style>
