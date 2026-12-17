<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue';
import SectionHead from './SectionHead.vue';
import { useLocale } from '../utils/useLocale.js';

const { t } = useLocale();

const certs = computed(() => [
  { title: 'Building with the Claude API', issuer: 'Anthropic', date: t('cze 2026', 'Jun 2026') },
  { title: 'Introduction to Model Context Protocol', issuer: 'Anthropic', date: t('cze 2026', 'Jun 2026') },
  { title: 'Claude Code in Action', issuer: 'Anthropic', date: t('cze 2026', 'Jun 2026') },
  { title: 'Introduction to Agent Skills', issuer: 'Anthropic', date: t('maj 2026', 'May 2026') },
  { title: 'ITS JavaScript', issuer: 'Certiport', date: t('gru 2024', 'Dec 2024') },
  { title: 'ITS Network Security', issuer: 'Certiport', date: t('gru 2024', 'Dec 2024') },
  { title: 'ITS Computational Thinking', issuer: 'Certiport', date: t('gru 2024', 'Dec 2024') },
  { title: 'ITS Networking', issuer: 'Certiport', date: t('maj 2024', 'May 2024') },
  { title: 'AZ-900 Azure Fundamentals', issuer: 'Microsoft', date: t('maj 2024', 'May 2024') },
  { title: 'ITS Databases', issuer: 'Certiport', date: t('lut 2024', 'Feb 2024') },
  { title: 'ITS Software Development', issuer: 'Certiport', date: t('sty 2024', 'Jan 2024') },
]);

// only the newest few by default, the rest is one click away
const CERTS_SHOWN = ref(6);
const allCerts = ref(false);
const shownCerts = computed(() => (allCerts.value ? certs.value : certs.value.slice(0, CERTS_SHOWN.value)));
let mq;
const syncShown = () => { CERTS_SHOWN.value = mq.matches ? 4 : 6; };
onMounted(() => { mq = window.matchMedia('(max-width: 700px)'); syncShown(); mq.addEventListener('change', syncShown); });
onUnmounted(() => mq && mq.removeEventListener('change', syncShown));

// Duolingo Score runs 0–160
const DUO = { score: 19, max: 160 };

const quests = computed(() => [
  {
    k: 'print',
    title: t('Druk 3D', '3D printing'),
    desc: t('Drukarka chodzi częściej niż zmywarka. Części do własnych projektów i zamienniki, których nikt już nie produkuje.', 'The printer runs more often than the dishwasher. Parts for my own projects and spares nobody makes anymore.'),
    icon: '<path d="M4 4h16v4H4z"/><path d="M6 8v4h12V8"/><path d="M12 12v3"/><path d="m10 15 2 2 2-2"/><path d="M5 21h14"/><path d="M8 19h8"/>',
  },
  {
    k: 'solder',
    title: t('Lutowanie', 'Soldering'),
    desc: t('Micro-USB na USB-C, naprawy i mody sprzętu audio.', 'Micro-USB to USB-C swaps, repairs and audio gear mods.'),
    icon: '<path d="m14 4 6 6"/><path d="m17 7-9.5 9.5"/><path d="M7.5 16.5 4 20"/><path d="m12 9 3 3"/><path d="M4 14c1.5 0 2 1 2 2"/>',
  },
  {
    k: 'elec',
    title: t('Elektronika', 'Electronics'),
    desc: t('Diagnoza i ożywianie sprzętu, który ktoś już spisał na straty.', 'Diagnosing and reviving gear someone already wrote off.'),
    icon: '<rect x="6" y="6" width="12" height="12" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><path d="M10 10h4v4h-4z"/>',
  },
  {
    k: 'rom',
    title: t('Custom ROM-y', 'Custom ROMs'),
    desc: t('OnePlus 8T na custom ROM-ie. Cel: 10 lat na jednym telefonie.', 'A OnePlus 8T on a custom ROM. Goal: ten years on one phone.'),
    icon: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/><path d="m10 8-2 2 2 2M14 8l2 2-2 2"/>',
  },
  {
    k: 'ru',
    title: t('Rosyjski', 'Russian'),
    desc: t('Duolingo, na razie poziom podstawowy.', 'Duolingo, elementary for now.'),
    icon: '<path d="M4 5h9"/><path d="M8.5 3v2"/><path d="M11 5c-1 4-3.5 7-7 9"/><path d="M6 9c1 2 3 3.5 5 4.5"/><path d="m12 21 4-9 4 9"/><path d="M13.5 18h5"/>',
    duo: true,
  },
  {
    k: 'urbex',
    title: 'Urbex',
    desc: t('Opuszczone miejsca w Małopolsce. Bez włamywania, za to z latarką.', 'Abandoned places in Lesser Poland. No break-ins, plenty of flashlight.'),
    icon: '<path d="M3 21h18"/><path d="M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h3"/><path d="m14 10 2 2M16 10l-2 2"/>',
  },
]);
</script>

<template>
  <section id="activity-extras" class="section tone-yellow">
    <div class="wrap">
      <SectionHead index="05" :title="t('Poza pracą', 'Beyond the job')" hint="cat extras.md" />

      <div class="bento">
        <!-- Certificates -->
        <article class="box b-certs" v-reveal="60">
          <div class="certs-head">
            <h3><span class="hdr">{{ t('Certyfikaty', 'Certificates') }}</span></h3>
            <span class="count mono">{{ certs.length }}</span>
          </div>
          <ul class="certs">
            <li v-for="c in shownCerts" :key="c.title">
              <span class="c-title"><span class="hdr">{{ c.title }}</span></span>
              <span class="c-meta mono">{{ c.issuer }} · {{ c.date }}</span>
            </li>
          </ul>
          <button v-if="certs.length > CERTS_SHOWN" type="button" class="more mono" :aria-expanded="allCerts" @click="allCerts = !allCerts">
            {{ allCerts ? t('Pokaż mniej', 'Show less') : t(`Pokaż wszystkie (${certs.length})`, `Show all (${certs.length})`) }}
          </button>
        </article>

        <!-- Sidequests -->
        <article class="box b-quests" v-reveal="80">
          <div class="certs-head">
            <h3><span class="hdr">Sidequests</span></h3>
          </div>
          <ul class="quests">
            <li v-for="(q, i) in quests" :key="q.k" class="quest" :style="{ '--i': i }">
              <svg class="q-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="q.icon"></svg>
              <div>
                <h4><span class="hdr">{{ q.title }}</span></h4>
                <p>{{ q.desc }}</p>
                <a v-if="q.duo" class="duo" href="https://www.linkedin.com/in/minislel/details/languages/" target="_blank" rel="noopener noreferrer" :aria-label="`Duolingo Score ${DUO.score} / ${DUO.max}`">
                  <span class="duo-top mono"><span>Duolingo Score</span><b>{{ DUO.score }}<i>/{{ DUO.max }}</i></b></span>
                  <span class="duo-bar" :style="{ '--p': DUO.score / DUO.max }"><span></span></span>
                </a>
              </div>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bento {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 1rem;
}
.box {
  position: relative;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  padding: clamp(1.5rem, 3vw, 2rem);
  overflow: hidden;
  transition: border-color .35s var(--ease), background-color .35s var(--ease);
}
.box::before {
  /* yellow edge that grows on hover */
  content: '';
  position: absolute;
  left: 0; top: 0;
  height: 2px;
  width: 48px;
  background: var(--accent);
  transition: width .6s var(--ease-out);
}
.box:hover { border-color: var(--line-2); background: var(--surface-2); }
.box:hover::before { width: 100%; }

.b-certs { grid-column: span 6; }
.b-quests { grid-column: span 6; }
.duo { display: block; margin-top: .75rem; max-width: 260px; }
.duo-top { display: flex; justify-content: space-between; align-items: baseline; font-size: .72rem; color: var(--text-3); }
.duo-top b { color: var(--accent); font-weight: 600; font-size: .82rem; }
.duo-top i { font-style: normal; color: var(--text-3); font-weight: 400; }
.duo-bar { display: block; margin-top: .35rem; height: 4px; background: var(--line); border-radius: 2px; overflow: hidden; }
.duo-bar span {
  display: block; height: 100%;
  background: var(--accent);
  transform-origin: left;
  transform: scaleX(0);
  transition: transform 1.2s var(--ease-out) .8s;
}
.b-quests.is-in .duo-bar span { transform: scaleX(var(--p)); }
.duo:hover .duo-top span { color: var(--text-2); }

.quests {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0 2rem;
  margin-top: .75rem;
}
.quest {
  display: flex;
  gap: .9rem;
  padding: 1.1rem 0;
  border-top: 1px solid var(--line);
  opacity: 0;
  transform: translateY(8px);
  transition: opacity .5s var(--ease), transform .6s var(--ease-out);
  transition-delay: calc(.2s + var(--i) * 70ms);
}
.b-quests.is-in .quest { opacity: 1; transform: none; }
.q-ico { width: 22px; height: 22px; flex: none; color: var(--accent); margin-top: .15rem; transition: transform .5s var(--ease-out); }
.quest:hover .q-ico { transform: rotate(-10deg) scale(1.1); }
h4 { font-weight: 600; font-size: 1.02rem; margin-bottom: .25rem; }
.quest p { font-size: .92rem; }


h3 {
  font-family: var(--font-display);
  font-size: 1.45rem;
  font-weight: 650;
  letter-spacing: -0.02em;
  margin-bottom: .6rem;
}
.box p { color: var(--text-2); }

.certs-head { display: flex; align-items: baseline; justify-content: space-between; }
.count { color: var(--accent); font-size: .9rem; }
.certs {
  margin-top: .75rem;
  columns: 2;
  column-gap: 2rem;
}
.certs li {
  break-inside: avoid;
  display: flex;
  flex-direction: column;
  padding: .65rem 0;
  border-bottom: 1px solid var(--line);
}
.more {
  margin-top: .9rem;
  font-size: .8rem;
  color: var(--accent);
  padding: .35rem 0;
  border-bottom: 1px dashed currentColor;
  cursor: pointer;
}
.more:hover { color: var(--text); }
.more:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.c-title { color: var(--text); font-size: .95rem; line-height: 1.35; }
.c-meta { color: var(--text-3); font-size: .74rem; margin-top: .2rem; }

@media (max-width: 960px) {
  .quests { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 560px) {
  .who { text-align: left; }
  .certs { columns: 1; }
  .quests { grid-template-columns: 1fr; }
}
</style>
