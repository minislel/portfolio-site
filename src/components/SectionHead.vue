<script setup>
defineProps({
  index: { type: String, required: true },
  title: { type: String, required: true },
  hint: { type: String, default: '' },
  lede: { type: String, default: '' },
});
</script>

<template>
  <header class="sh">
    <div class="sh-rule" v-reveal>
      <span class="sh-idx mono">{{ index }}</span>
      <span class="sh-line" aria-hidden="true"></span>
      <span v-if="hint" class="sh-hint mono">{{ hint }}</span>
    </div>
    <h2 class="sh-title" v-reveal="80"><span class="hdr">{{ title }}</span></h2>
    <p v-if="lede" class="sh-lede" v-reveal="160">{{ lede }}</p>
  </header>
</template>

<style scoped>
.sh { margin-bottom: clamp(2.5rem, 6vw, 4rem); }

.sh-rule {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  color: var(--text-3);
  font-size: .82rem;
}
.sh-idx { color: var(--accent); font-weight: 600; }
.sh-line {
  flex: 1;
  height: 1px;
  background: var(--line-2);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 1.4s var(--ease-out) .15s;
  position: relative;
}
.sh-line::after {
  /* short accent segment that rides in with the line */
  content: '';
  position: absolute;
  left: 0; top: 0;
  width: 56px; height: 1px;
  background: var(--accent);
}
.is-in .sh-line { transform: scaleX(1); }
.sh-hint { white-space: nowrap; }

.sh-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2.2rem, 5.5vw, 3.8rem);
  line-height: 1.02;
  letter-spacing: -0.035em;
  max-width: 18ch;
}
.sh-lede {
  margin-top: 1.1rem;
  color: var(--text-2);
  font-size: 1.08rem;
  max-width: 58ch;
}

@media (max-width: 560px) {
  .sh-hint { display: none; }
}
</style>
