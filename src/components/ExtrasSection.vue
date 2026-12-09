<script setup>
import { computed } from 'vue';
import SectionHead from './SectionHead.vue';
import { useLocale } from '../utils/useLocale.js';
import rskoparkiImg from '../assets/rskoparki_bright.webp';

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

// Duolingo Score runs 0–160
const DUO = { score: 19, max: 160 };

const quests = computed(() => [
  {
    k: 'print',
    title: t('Druk 3D', '3D printing'),
    desc: t('Drukarka chodzi częściej niż zmywarka. Części do własnych projektów, zamienniki, których nikt już nie produkuje, i parę rzeczy, które lepiej zobaczyć niż opisać.', 'The printer runs more often than the dishwasher. Parts for my own projects, spares nobody makes anymore, and a few things better seen than described.'),
    icon: '<path d="M4 4h16v4H4z"/><path d="M6 8v4h12V8"/><path d="M12 12v3"/><path d="m10 15 2 2 2-2"/><path d="M5 21h14"/><path d="M8 19h8"/>',
  },
  {
    k: 'solder',
    title: t('Lutowanie', 'Soldering'),
    desc: t('Przeróbki z micro-USB na USB-C, naprawy i mody sprzętu audio. Samozwańczy druciarz z certyfikatem „działa, nie ruszać”.', 'Micro-USB to USB-C swaps, repairs and audio gear mods. Self-taught tinkerer, certified "works, don\'t touch it".'),
    icon: '<path d="m14 4 6 6"/><path d="m17 7-9.5 9.5"/><path d="M7.5 16.5 4 20"/><path d="m12 9 3 3"/><path d="M4 14c1.5 0 2 1 2 2"/>',
  },
  {
    k: 'elec',
    title: t('Elektronika', 'Electronics'),
    desc: t('Diagnoza, wymiana podzespołów i ożywianie sprzętu, który ktoś już spisał na straty. Czasem coś pyknie, ale to też są dane diagnostyczne.', 'Diagnosing, swapping components and reviving gear someone already wrote off. Sometimes something pops, which is diagnostic data too.'),
    icon: '<rect x="6" y="6" width="12" height="12" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><path d="M10 10h4v4h-4z"/>',
  },
  {
    k: 'rom',
    title: t('Custom ROM-y', 'Custom ROMs'),
    desc: t('OnePlus 8T na custom ROM-ie z rootem. Cel: wytrzymać na jednym telefonie 10 lat i zobaczyć, kto się pierwszy podda.', 'A OnePlus 8T on a custom ROM with root. Goal: ten years on one phone, and see who gives up first.'),
    icon: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/><path d="m10 8-2 2 2 2M14 8l2 2-2 2"/>',
  },
  {
    k: 'ru',
    title: t('Rosyjski', 'Russian'),
    desc: t('Uczę się na Duolingo, na razie poziom podstawowy. Wynik leci w górę powoli, ale leci.', 'Learning on Duolingo, elementary for now. The score climbs slowly, but it climbs.'),
    icon: '<path d="M4 5h9"/><path d="M8.5 3v2"/><path d="M11 5c-1 4-3.5 7-7 9"/><path d="M6 9c1 2 3 3.5 5 4.5"/><path d="m12 21 4-9 4 9"/><path d="M13.5 18h5"/>',
    duo: true,
  },
  {
    k: 'urbex',
    title: 'Urbex',
    desc: t('Opuszczone miejsca w Krakowie i Małopolsce. Bez włamywania, za to z latarką.', 'Abandoned places around Kraków and Lesser Poland. No break-ins, plenty of flashlight.'),
    icon: '<path d="M3 21h18"/><path d="M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h3"/><path d="m14 10 2 2M16 10l-2 2"/>',
  },
]);
</script>

<template>
  <section id="activity-extras" class="section tone-yellow">
    <div class="wrap">
      <SectionHead index="05" :title="t('Poza pracą', 'Beyond the job')" hint="cat extras.md" />

      <div class="bento">
        <!-- Family IT support -->
        <article class="box b-support" v-reveal>
          <svg class="box-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>
          <h3>{{ t('Rodzinny helpdesk', 'Family helpdesk') }}</h3>
          <p>{{ t('Jestem tym ziomkiem w rodzinie, do którego wszyscy idą z elektroniką, telefonem, PC, internetem, niedziałającą drukarką czy konfiguracją kamer.', 'I\'m the go-to guy in the family for electronics, phones, PCs, internet, broken printers and setting up cameras.') }}</p>
          <p class="gain"><strong>{{ t('Co mi to dało:', 'What it taught me:') }}</strong> {{ t('praca z użytkownikiem końcowym, tłumaczenie problemów na prosty język i spokojne gaszenie pożarów pod presją czasu.', 'working with end users, explaining problems in plain words and calm troubleshooting under time pressure.') }}</p>
        </article>

        <!-- Student government -->
        <article class="box b-gov" v-reveal="100">
          <svg class="box-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
          <h3>{{ t('Samorząd studencki', 'Student government') }}</h3>
          <p>{{ t('Współorganizacja hackathonów, imprez świątecznych i juwenaliowych oraz uczelnianego kina plenerowego. Logistyka, technika i koordynacja ludzi.', 'Co-organising hackathons, holiday and spring festival events and the campus outdoor cinema. Logistics, tech and coordinating people.') }}</p>
          <p class="gain"><strong>{{ t('Co mi to dało:', 'What it taught me:') }}</strong> {{ t('komunikacja, negocjacje, budżet i dowożenie rzeczy od pomysłu do finału.', 'communication, negotiation, budgets and seeing things through from idea to finish.') }}</p>
        </article>

        <!-- Certificates -->
        <article class="box b-certs" v-reveal="60">
          <div class="certs-head">
            <h3>{{ t('Certyfikaty', 'Certificates') }}</h3>
            <span class="count mono">{{ certs.length }}</span>
          </div>
          <ul class="certs">
            <li v-for="c in certs" :key="c.title">
              <span class="c-title">{{ c.title }}</span>
              <span class="c-meta mono">{{ c.issuer }} · {{ c.date }}</span>
            </li>
          </ul>
        </article>

        <!-- rskoparki.pl -->
        <a class="box b-site" href="https://rskoparki.pl" target="_blank" rel="noopener noreferrer" v-reveal="160">
          <div class="site-img">
            <img :src="rskoparkiImg" alt="rskoparki.pl" loading="lazy" width="1200" height="670" />
          </div>
          <h3>rskoparki.pl <span class="arr" aria-hidden="true">↗</span></h3>
          <p>{{ t('Strona dla lokalnej firmy od robót ziemnych: zrobienie strony, deploy na Vercel, domena, SEO i GEO oraz wizytówka w Google.', 'A site for a local earthworks company: build, Vercel deployment, domain, SEO & GEO and a Google Business profile.') }}</p>
        </a>

        <!-- Sidequests -->
        <article class="box b-quests" v-reveal="80">
          <div class="certs-head">
            <h3>Sidequests</h3>
            <span class="count mono">{{ quests.length }} {{ t('aktywnych', 'active') }}</span>
          </div>
          <ul class="quests">
            <li v-for="(q, i) in quests" :key="q.k" class="quest" :style="{ '--i': i }">
              <svg class="q-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="q.icon"></svg>
              <div>
                <h4>{{ q.title }}</h4>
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

.b-support { grid-column: span 3; }
.b-gov { grid-column: span 3; }
.b-certs { grid-column: span 4; }
.b-site { grid-column: span 2; display: flex; flex-direction: column; }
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

.box-ico {
  width: 28px; height: 28px;
  color: var(--accent);
  margin-bottom: 1.25rem;
  transition: transform .6s var(--ease-out);
}
.box:hover .box-ico { transform: rotate(-12deg); }

h3 {
  font-family: var(--font-display);
  font-size: 1.45rem;
  font-weight: 650;
  letter-spacing: -0.02em;
  margin-bottom: .6rem;
}
.box p { color: var(--text-2); }
.gain { margin-top: 1rem; font-size: .95rem; }
.gain strong { color: var(--text); font-weight: 600; }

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
.c-title { color: var(--text); font-size: .95rem; line-height: 1.35; }
.c-meta { color: var(--text-3); font-size: .74rem; margin-top: .2rem; }

.site-img {
  margin: calc(clamp(1.5rem, 3vw, 2rem) * -1) calc(clamp(1.5rem, 3vw, 2rem) * -1) 1.5rem;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-bottom: 1px solid var(--line);
}
.site-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 1s var(--ease-out); }
.b-site:hover .site-img img { transform: scale(1.05); }
.b-site .arr { display: inline-block; color: var(--accent); transition: transform .35s var(--ease-out); }
.b-site:hover .arr { transform: translate(3px, -3px); }

@media (max-width: 960px) {
  .b-support, .b-gov { grid-column: span 6; }
  .b-certs { grid-column: span 6; }
  .b-site { grid-column: span 6; }
  .quests { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 560px) {
  .certs { columns: 1; }
  .quests { grid-template-columns: 1fr; }
}
</style>
