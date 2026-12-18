<script setup>
import { computed } from 'vue';
import SectionHead from './SectionHead.vue';
import { getTechIconMarkup } from '../utils/techIcons.js';
import { useLocale } from '../utils/useLocale.js';

const { t } = useLocale();

const tiers = computed(() => [
  {
    level: 3,
    title: t('Na co dzień', 'Daily drivers'),
    desc: t('Używam ich regularnie, także produkcyjnie.', 'I use these regularly, in production too.'),
    techs: ['C# / .NET', 'ASP.NET', 'Git', 'Docker', 'Hangfire', 'Linux', 'Jira', 'Google Antigravity', 'Claude'],
    note: t('// Claude pisze szybciej, decyzje zostają moje.', '// Claude types faster, I make the calls.'),
  },
  {
    level: 2,
    title: t('Sprawdzone w projektach', 'Proven in projects'),
    desc: t('Przetestowane w moich projektach i w aplikacjach komercyjnych.', 'Tested in my own projects and in commercial apps.'),
    techs: ['Flutter', 'PostgreSQL', 'TypeScript', 'JavaScript', 'Vue', 'Datadog', 'TrueNAS SCALE', 'Tailscale'],
  },
  {
    level: 1,
    title: t('Grzebię i eksperymentuję', 'Tinkering'),
    desc: t('Rzeczy, które zgłębiam w domowym labie.', 'Things I dig into in my home lab.'),
    techs: ['Android Internals', 'Cloudflare Tunnel', 'Semantic Kernel'],
  },
]);
</script>

<template>
  <section id="technologie" class="section tone-orange">
    <div class="wrap">
      <SectionHead
        index="03"
        :title="t('Z czym pracuję', 'What I work with')"
        hint="cat stack.json"
        :lede="t('Podzielone uczciwie: od narzędzi, w których siedzę codziennie, po te, którymi dopiero się bawię.', 'Sorted honestly: from tools I live in every day to ones I\'m still playing with.')"
      />

      <div class="tiers">
        <article v-for="(tier, ti) in tiers" :key="tier.level" class="tier" v-reveal="ti * 120">
          <header class="tier-head">
            <div class="meter" role="img" :aria-label="`${tier.level}/3`">
              <span v-for="n in 3" :key="n" :class="{ on: n <= tier.level }" :style="{ '--n': n }"></span>
            </div>
            <h3><span class="hdr">{{ tier.title }}</span></h3>
            <p>{{ tier.desc }}</p>
          </header>
          <ul>
            <li v-for="(tech, i) in tier.techs" :key="tech" :style="{ '--i': i }">
              <span class="ico" v-html="getTechIconMarkup(tech)"></span>
              <span class="hdr">{{ tech }}</span>
            </li>
          </ul>
          <p v-if="tier.note" class="tier-note mono">{{ tier.note }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tiers {
  display: grid;
  grid-template-columns: 1.25fr 1fr 1fr;
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  overflow: hidden;
}
.tier {
  background: var(--bg);
  padding: clamp(1.5rem, 3vw, 2.25rem);
  transition: background-color .4s var(--ease);
}
.tier:hover { background: var(--bg-2); }

.tier-head { margin-bottom: 1.75rem; }
.meter { display: flex; gap: 4px; margin-bottom: 1.25rem; }
.meter span {
  width: 22px; height: 4px;
  border-radius: 1px;
  background: var(--line-2);
}
.meter span.on {
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .5s var(--ease-out);
  transition-delay: calc(var(--n) * 120ms + 300ms);
}
.is-in .meter span.on { transform: scaleX(1); }

h3 {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 650;
  letter-spacing: -0.02em;
}
.tier-head p { color: var(--text-2); margin-top: .4rem; font-size: .96rem; }

ul { display: flex; flex-wrap: wrap; gap: .5rem; }
li {
  display: inline-flex;
  align-items: center;
  gap: .55rem;
  padding: .45rem .7rem;
  border: 1px solid var(--line-2);
  border-radius: var(--r);
  font-size: .9rem;
  color: var(--text);
  background: var(--bg);
  transition: border-color .25s, transform .3s var(--ease-out);
  opacity: 0;
  transform: translateY(8px);
}
.is-in li {
  opacity: 1;
  transform: none;
  transition: opacity .5s var(--ease) calc(var(--i) * 35ms + 250ms), transform .6s var(--ease-out) calc(var(--i) * 35ms + 250ms), border-color .25s;
}
li:hover { border-color: var(--accent); }
.tier-note {
  margin-top: 1.1rem;
  font-size: .78rem;
  line-height: 1.5;
  color: var(--text-3);
  text-wrap: balance;
}
.ico { display: flex; }
.ico :deep(svg), .ico :deep(img) { width: 16px; height: 16px; }

@media (max-width: 960px) {
  .tiers { grid-template-columns: 1fr; }
}
</style>
