<script setup>
import { computed } from 'vue';
import SectionHead from './SectionHead.vue';
import { useLocale } from '../utils/useLocale.js';

const { t } = useLocale();

const facts = computed(() => [
  { k: t('Rola', 'Role'), v: t('Backend developer .NET (głównie), ale chętnie wchodzę w inne technologie', '.NET backend developer (mainly), happy to step into other tech') },
  { k: t('Baza', 'Based in'), v: t('Kraków, rodzinnie okolice Krynicy-Zdroju', 'Kraków, family roots near Krynica-Zdrój') },
  { k: t('Studia', 'Studies'), v: t('Informatyka stosowana (inż.), WSEI / DSW IDEIS. Obrona wiosną 2027', 'Applied Computer Science (B.Eng.), WSEI / DSW IDEIS. The big ending in spring 2027') },
  { k: t('Języki', 'Languages'), v: t('Polski ojczysty, Angielski C1', 'Polish Native, English C1') },
]);


</script>

<template>
  <section id="o-mnie" class="section tone-blue">
    <div class="wrap">
      <SectionHead index="01" :title="t('O mnie', 'About me')" hint="whoami" />

      <div class="about">
        <div class="statement" v-reveal>
          <p>
            <span class="hdr">{{ t('Zero lania wody.', 'No fluff.') }}</span>{{ ' ' }}<span class="dim">{{ t('Wolę po prostu cieszyć się tym, co robię, niż pisać o „pasji do programowania”.', 'I\'d rather enjoy what I do than write about my "passion for programming".') }}</span>
          </p>
        </div>

        <dl class="facts">
          <div v-for="(f, i) in facts" :key="i" class="fact" v-reveal="i * 70">
            <dt class="mono">{{ f.k }}</dt>
            <dd><span class="hdr">{{ f.v }}</span></dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: clamp(2.5rem, 7vw, 6rem);
  align-items: start;
}

.statement p:first-child {
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 3.2vw, 2.4rem);
  line-height: 1.18;
  letter-spacing: -0.025em;
  font-weight: 600;
}
.statement .dim { color: var(--text-2); font-weight: 500; }

.facts { border-top: 1px solid var(--line-2); }
.fact {
  display: grid;
  grid-template-columns: 8.5rem 1fr;
  gap: 1rem;
  padding: 1.1rem 0;
  border-bottom: 1px solid var(--line);
  position: relative;
}
.fact::before {
  content: '';
  position: absolute;
  left: 0; top: -1px;
  height: 1px;
  width: 0;
  background: var(--accent);
  transition: width .5s var(--ease-out);
}
.fact:hover::before { width: 100%; }
dt { color: var(--text-3); font-size: .82rem; padding-top: .2rem; }
dd { color: var(--text); }

@media (max-width: 860px) {
  .about { grid-template-columns: 1fr; }
}
@media (max-width: 480px) {
  .fact { grid-template-columns: 1fr; gap: .25rem; }
}
</style>
