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
      <span>© {{ new Date().getFullYear() }} Marcin Świderski</span>
      <span>{{ t('Vue 3 + Vite · hostowane na moim HomeLabie', 'Vue 3 + Vite · hosted on my HomeLab') }}</span>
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
  gap: .75rem 2rem;
  font-size: .86rem;
  color: var(--text-3);
}
.bottom .u-link { color: var(--text-2); font-size: .86rem; }
</style>
