<script setup>
import { computed } from 'vue';
import SectionHead from './SectionHead.vue';
import { getTechIconMarkup } from '../utils/techIcons.js';
import { useLocale } from '../utils/useLocale.js';
import tinderImg from '../assets/project_tinder_copilot.webp';
import homelabImg from '../assets/project_homelab_truenas.webp';
import dfStart from '../assets/dropflow_start.webp';
import dfReady from '../assets/dropflow_ready.webp';
import dfOrders from '../assets/dropflow_orders.webp';
import dropflowIcon from '../assets/dropflow-icon.webp';
import tinderIcon from '../assets/tinder-copilot-icon.webp';

const { t } = useLocale();

const status = computed(() => ({
  wip: t('W budowie', 'In progress'),
  active: t('Działa', 'Running'),
  archived: t('Archiwum (PoC)', 'Archived (PoC)'),
}));

const featured = computed(() => ({
  title: 'DropFlow',
  kind: t('SaaS · praca inżynierska', 'SaaS · engineering thesis'),
  icon: dropflowIcon,
  desc: t(
    'Dropshipping bez technicznego progu wejścia: produkt od dostawcy (np. AliExpress) zamienia się w gotową ofertę na marketplace, a zamówienia z obu stron spływają do jednej listy. Robię to dla początkujących JDG, którzy nie chcą sklejać pięciu paneli.',
    'Dropshipping without the technical barrier: a supplier product (e.g. from AliExpress) becomes a ready marketplace listing, and orders from both sides land in one list. Built for first-time sole traders who don\'t want to juggle five dashboards.'
  ),
  screens: [
    { src: dfReady, alt: t('DropFlow: kreator nowej oferty', 'DropFlow: new listing wizard') },
    { src: dfStart, alt: t('DropFlow: ekran startowy ze sprzedażą i zadaniami', 'DropFlow: home screen with sales and to-dos') },
    { src: dfOrders, alt: t('DropFlow: zamówienia', 'DropFlow: orders') },
  ],
  roadmap: [
    { s: 'done', l: t('Kanoniczny model danych + oryginalne payloady z platform', 'Canonical data model + original platform payloads') },
    { s: 'done', l: t('Mapowanie produktów do katalogu Allegro', 'Product mapping to the Allegro catalogue') },
    { s: 'wip', l: t('Integracje Allegro i AliExpress', 'Allegro and AliExpress integrations'), n: t('w dużej części gotowe', 'mostly done') },
    { s: 'wip', l: t('Moduł AI do podpowiadania parametrów', 'AI module for suggesting parameters'), n: 'PoC' },
    { s: 'todo', l: 'TikTok Shop' },
    { s: 'todo', l: t('Przetwarzanie zdjęć produktów', 'Product image processing') },
  ],
  techs: ['C# / .NET 10', 'Clean Architecture', 'MediatR', 'Flutter', 'PostgreSQL', 'Docker'],
}));

const doneCount = computed(() => featured.value.roadmap.filter((r) => r.s === 'done').length);

const others = computed(() => [
  {
    title: 'HomeLab',
    kind: t('Infrastruktura', 'Infrastructure'),
    status: 'active',
    image: homelabImg,
    desc: t(
      'Prywatny serwer na TrueNAS SCALE: usługi w kontenerach Dockera, automatyczne kopie zapasowe i zdalny dostęp przez VPN.',
      'A private TrueNAS SCALE server: services in Docker containers, automated backups and remote access over VPN.'
    ),
    note: t('Ta strona jest hostowana właśnie na nim.', 'This very site is hosted on it.'),
    techs: ['TrueNAS SCALE', 'Docker', 'Cloudflare Tunnel', 'Tailscale'],
  },
  {
    title: 'Tinder Copilot',
    kind: t('Rozszerzenie Chrome', 'Chrome extension'),
    status: 'archived',
    image: tinderImg,
    icon: tinderIcon,
    desc: t(
      'Eksperymentalny asystent AI do rozmów w aplikacji randkowej: analizuje profil i historię czatu, podpowiada tekst jak GitHub Copilot i ocenia wiadomości w stylu szachowym (brilliant, blunder, inaccuracy).',
      'An experimental AI assistant for dating-app chats: reads the profile and chat history, suggests text GitHub Copilot-style and rates messages chess-style (brilliant, blunder, inaccuracy).'
    ),
    github: 'https://github.com/minislel/TinderCopilotRewrite',
    techs: ['TypeScript', 'LLM Integration', 'Prompt Engineering'],
  },
]);
</script>

<template>
  <section id="projekty" class="section tone-rose">
    <div class="wrap">
      <SectionHead index="04" :title="t('Projekty', 'Projects')" hint="ls ~/projects" />

      <!-- Featured: DropFlow, still under construction -->
      <article class="wip" v-reveal>
        <div class="tape" aria-hidden="true"></div>
        <span class="corner c-tl" aria-hidden="true"></span>
        <span class="corner c-tr" aria-hidden="true"></span>
        <span class="corner c-bl" aria-hidden="true"></span>
        <span class="corner c-br" aria-hidden="true"></span>

        <div class="wip-inner">
          <div class="stage">
            <figure v-for="(sc, i) in featured.screens" :key="i" :class="['phone', 'ph-' + i]">
              <img :src="sc.src" :alt="sc.alt" loading="lazy" width="540" height="1144" />
            </figure>
            <div class="phone ph-next" aria-hidden="true">
              <span class="sk sk-h"></span>
              <span class="sk"></span><span class="sk short"></span>
              <span class="sk-box"></span>
              <span class="sk"></span><span class="sk short"></span>
              <span class="next-lbl mono">TikTok Shop<br />{{ t('w kolejce', 'queued') }}</span>
            </div>
          </div>

          <div class="wip-body">
            <div class="p-meta">
              <span class="status s-wip">{{ t('W budowie', 'Under construction') }}</span>
              <span class="kind">{{ featured.kind }}</span>
            </div>
            <h3 class="p-title">
              <img :src="featured.icon" alt="" class="p-icon" />
              {{ featured.title }}
            </h3>
            <p class="p-desc">{{ featured.desc }}</p>

            <div class="road">
              <div class="road-head mono">
                <span>roadmap</span>
                <span>{{ doneCount }}/{{ featured.roadmap.length }} {{ t('gotowe', 'done') }}</span>
              </div>
              <ol>
                <li v-for="(r, i) in featured.roadmap" :key="i" :class="'r-' + r.s" :style="{ '--i': i }">
                  <span class="box" aria-hidden="true"></span>
                  <span class="r-l">{{ r.l }}</span>
                  <span v-if="r.n" class="r-n mono">{{ r.n }}</span>
                  <span class="sr-only">{{ r.s === 'done' ? t('(gotowe)', '(done)') : r.s === 'wip' ? t('(w trakcie)', '(in progress)') : t('(w planach)', '(planned)') }}</span>
                </li>
              </ol>
            </div>

            <ul class="p-tags">
              <li v-for="tech in featured.techs" :key="tech" class="tag">
                <span class="tag-ico" v-html="getTechIconMarkup(tech)"></span>{{ tech }}
              </li>
            </ul>
            <p class="wip-foot mono">start 03.2026 · {{ t('obrona wiosną 2027', 'thesis defence spring 2027') }}</p>
          </div>
        </div>
      </article>

      <div class="grid">
        <article v-for="(p, i) in others" :key="p.title" :class="['card', 's-' + p.status]" v-reveal="i * 120">
          <div class="card-media">
            <img :src="p.image" :alt="p.title" loading="lazy" width="1200" height="670" />
          </div>
          <div class="card-body">
            <div class="p-meta">
              <span :class="['status', 's-' + p.status]">{{ status[p.status] }}</span>
              <span class="kind">{{ p.kind }}</span>
            </div>
            <h3 class="p-title">
              <img v-if="p.icon" :src="p.icon" alt="" class="p-icon" />
              {{ p.title }}
            </h3>
            <p class="p-desc">{{ p.desc }}</p>
            <p v-if="p.note" class="p-note mono">↳ {{ p.note }}</p>
            <ul class="p-tags">
              <li v-for="tech in p.techs" :key="tech" class="tag">
                <span class="tag-ico" v-html="getTechIconMarkup(tech)"></span>{{ tech }}
              </li>
            </ul>
            <a v-if="p.github" :href="p.github" target="_blank" rel="noopener noreferrer" class="u-link p-link">
              {{ t('Kod na GitHubie', 'Code on GitHub') }} <span class="arr" aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* shared bits */
.p-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .5rem 1rem;
  font-size: .86rem;
  margin-bottom: 1rem;
}
.status {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  font-family: var(--font-mono);
  font-size: .8rem;
  color: var(--text);
}
.status::before {
  content: '';
  width: 8px; height: 8px;
  border-radius: 2px;
  background: currentColor;
}
.status.s-wip::before { background: var(--yellow); animation: pulse-sq 1.6s steps(1) infinite; }
.status.s-active::before { background: var(--green); }
.status.s-archived { color: var(--text-3); }
.status.s-archived::before { background: var(--text-3); }
@keyframes pulse-sq { 50% { opacity: .3; } }
.kind { color: var(--text-3); }

.p-title {
  display: flex;
  align-items: center;
  gap: .75rem;
  font-family: var(--font-display);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.05;
}
.p-icon { width: 36px; height: 36px; border-radius: var(--r); flex: none; }
.p-desc { color: var(--text-2); margin-top: 1rem; }
.p-tags { display: flex; flex-wrap: wrap; gap: .45rem; margin-top: 1.5rem; }
.tag-ico { display: flex; }
.tag-ico :deep(svg), .tag-ico :deep(img) { width: 14px; height: 14px; }

/* Featured: WIP */
.wip {
  position: relative;
  border: 1px dashed var(--line-2);
  border-radius: var(--r-lg);
  background:
    linear-gradient(var(--line) 1px, transparent 1px) 0 0 / 28px 28px,
    linear-gradient(90deg, var(--line) 1px, transparent 1px) 0 0 / 28px 28px,
    var(--bg-2);
  background-blend-mode: normal;
  margin-bottom: clamp(2.5rem, 5vw, 4rem);
  overflow: hidden;
}
.wip::before {
  /* fade the blueprint grid so it stays a hint */
  content: '';
  position: absolute;
  inset: 0;
  background: var(--bg-2);
  opacity: .82;
  pointer-events: none;
}
.tape {
  position: relative;
  height: 12px;
  background: repeating-linear-gradient(-45deg, var(--yellow) 0 12px, #16181b 12px 24px);
  background-size: 34px 12px;
  animation: tape 2.4s linear infinite;
  border-bottom: 1px solid #16181b;
}
@keyframes tape { to { background-position: 34px 0; } }
.corner { position: absolute; width: 14px; height: 14px; border-color: var(--yellow); border-style: solid; border-width: 0; z-index: 1; }
.c-tl { top: 22px; left: 10px; border-top-width: 2px; border-left-width: 2px; }
.c-tr { top: 22px; right: 10px; border-top-width: 2px; border-right-width: 2px; }
.c-bl { bottom: 10px; left: 10px; border-bottom-width: 2px; border-left-width: 2px; }
.c-br { bottom: 10px; right: 10px; border-bottom-width: 2px; border-right-width: 2px; }

.wip-inner {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: clamp(1.75rem, 4vw, 3.5rem);
  align-items: center;
  padding: clamp(1.5rem, 4vw, 3rem);
}

/* fanned phones */
.stage {
  position: relative;
  aspect-ratio: 1 / 1;
  max-width: 600px;
  width: 100%;
  justify-self: center;
}
.phone {
  position: absolute;
  top: 50%;
  width: 38%;
  aspect-ratio: 540 / 1144;
  margin: 0;
  border-radius: 14px;
  border: 1px solid var(--line-2);
  background: #0a0a0c;
  padding: 4px;
  overflow: hidden;
  box-shadow: 0 18px 40px -18px rgba(0, 0, 0, .7);
  transition: transform .7s var(--ease-out), opacity .6s var(--ease);
}
.phone img { width: 100%; height: 100%; object-fit: cover; border-radius: 10px; display: block; }
/* resting positions once revealed */
.ph-0 { left: 0;   transform: translateY(-46%) rotate(-7deg); z-index: 1; }
.ph-1 { left: 22%; transform: translateY(-53%); z-index: 3; }
.ph-2 { left: 41%; transform: translateY(-49%) rotate(5deg); z-index: 2; }
.ph-next { left: 63%; transform: translateY(-43%) rotate(10deg); z-index: 1; display: flex; }
/* hidden state before reveal: stacked */
.wip:not(.is-in) .phone { transform: translateY(-40%) rotate(0); opacity: 0; }
.ph-1 { transition-delay: .1s; }
.ph-2 { transition-delay: .22s; }
.ph-0 { transition-delay: .3s; }
.ph-next { transition-delay: .5s; }
.wip:hover .ph-0 { transform: translateY(-46%) translateX(-6%) rotate(-10deg); }
.wip:hover .ph-2 { transform: translateY(-50%) translateX(6%) rotate(6deg); }
.wip:hover .ph-1 { transform: translateY(-57%); }
.wip:hover .ph-next { transform: translateY(-42%) translateX(10%) rotate(12deg); }

/* skeleton "next screen" */
.ph-next {
  border-style: dashed;
  background: var(--surface);
  padding: 12% 9%;
  flex-direction: column;
  gap: 6%;
}
.sk { display: block; height: 6px; width: 80%; background: var(--line-2); border-radius: 2px; }
.sk.short { width: 50%; }
.sk-h { height: 10px; width: 60%; }
.sk-box { display: block; height: 22%; border: 1px dashed var(--line-2); border-radius: 4px; }
.next-lbl { margin-top: auto; align-self: flex-end; text-align: right; font-size: .66rem; color: var(--yellow); line-height: 1.4; }

.wip-body .p-title { font-size: clamp(2.2rem, 4.5vw, 3.2rem); }
.wip-body .p-icon { width: 44px; height: 44px; }
.status.s-wip { color: var(--yellow); }

.road {
  margin-top: 1.5rem;
  border: 1px solid var(--line);
  border-radius: var(--r);
  background: var(--surface);
  padding: .9rem 1rem .6rem;
}
.road-head {
  display: flex;
  justify-content: space-between;
  font-size: .74rem;
  color: var(--text-3);
  padding-bottom: .55rem;
  border-bottom: 1px solid var(--line);
  margin-bottom: .35rem;
}
.road ol { display: grid; }
.road li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .7rem;
  padding: .38rem 0;
  font-size: .93rem;
  opacity: 0;
  transform: translateX(-6px);
  transition: opacity .5s var(--ease), transform .5s var(--ease-out);
  transition-delay: calc(.5s + var(--i) * 90ms);
}
.wip.is-in .road li { opacity: 1; transform: none; }
.box {
  width: 14px; height: 14px; flex: none;
  border: 1.5px solid var(--line-2);
  border-radius: 3px;
  position: relative;
}
.r-done .box { background: var(--green); border-color: var(--green); }
.r-done .box::after {
  content: '';
  position: absolute;
  left: 3.5px; top: 0.5px;
  width: 4px; height: 8px;
  border: solid #0d0e10;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}
.r-l { flex: 1; min-width: 14ch; }
.r-done .r-l { color: var(--text-2); }
.r-wip .box { border-color: var(--yellow); }
.r-wip .box::after {
  content: '';
  position: absolute;
  inset: 2px;
  background: var(--yellow);
  clip-path: inset(0 50% 0 0);
  animation: half 1.8s steps(1) infinite;
}
@keyframes half { 50% { clip-path: inset(0 0 0 50%); } }
.r-todo .r-l { color: var(--text-3); }
.r-todo .box { border-style: dashed; border-color: var(--text-3); }
.r-n {
  margin-left: auto;
  font-size: .7rem;
  color: var(--yellow);
  border: 1px solid rgba(242, 201, 76, .35);
  border-radius: 3px;
  padding: .05rem .4rem;
  white-space: nowrap;
}
.wip-foot { margin-top: 1.25rem; font-size: .78rem; color: var(--text-3); }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* Cards */
.card-media {
  position: relative;
  overflow: hidden;
  border-radius: var(--r-lg);
  border: 1px solid var(--line);
  background: var(--surface);
  aspect-ratio: 1200 / 670;
}
.card-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top left;
  transition: transform 1.2s var(--ease-out);
}
.card-media::after {
  /* wipe that uncovers the screenshot on reveal */
  content: '';
  position: absolute;
  inset: 0;
  background: var(--accent);
  transform-origin: right;
  transition: transform 1s var(--ease-out) .15s;
}
.is-in .card-media::after { transform: scaleX(0); }
.card:hover .card-media img { transform: scale(1.04); }
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.25rem, 3vw, 2rem);
}
.card {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line-2);
  padding-top: 1.5rem;
  position: relative;
}
.card::before {
  content: '';
  position: absolute;
  top: -1px; left: 0;
  height: 1px; width: 0;
  background: var(--accent);
  transition: width .6s var(--ease-out);
}
.card:hover::before { width: 100%; }
.card-body { padding-top: 1.5rem; display: flex; flex-direction: column; flex: 1; }
.card .p-title { font-size: 1.9rem; }
.p-note { margin-top: .9rem; font-size: .82rem; color: var(--accent); }
.p-link { margin-top: 1.5rem; align-self: flex-start; }

.card.s-archived .card-media img { filter: grayscale(.85) brightness(.8); transition: transform 1.2s var(--ease-out), filter .5s; }
.card.s-archived:hover .card-media img { filter: grayscale(.2); }

@media (prefers-reduced-motion: reduce) {
  .card-media::after { display: none; }
  .tape, .r-wip .box::after, .status.s-wip::before { animation: none; }
}

@media (max-width: 900px) {
  .wip-inner, .grid { grid-template-columns: 1fr; }
  .stage { max-width: 440px; }
  .next-lbl { font-size: .56rem; }
}
</style>
