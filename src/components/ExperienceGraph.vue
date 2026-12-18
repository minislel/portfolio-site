<script setup>
// Experience as a git graph.
// Desktop: `main` runs down the middle, jobs branch off to the left,
// education to the right; each branch forks at 45°, runs beside its card and
// merges back. Studies are an open PR still waiting for its merge (2027).
// Mobile: one rail on the left, every branch forks/merges next to its card.
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue';
import SectionHead from './SectionHead.vue';
import { getTechIconMarkup } from '../utils/techIcons.js';
import { useLocale } from '../utils/useLocale.js';
import zspLogo from '../assets/zsp.webp';
import spzozLogo from '../assets/spzoz-krynica.webp';
import wseiLogo from '../assets/wsei.webp';
import maximaLogo from '../assets/maxima.webp';
import senteLogo from '../assets/sente.webp';

const { t, locale } = useLocale();

const C = {
  // CSS variables, so the graph follows the light/dark palette
  sente: 'var(--yellow)',
  maxima: 'var(--rose)',
  wsei: 'var(--green)',
  zsp: 'var(--orange)',
  spzoz: 'var(--blue)',
};

const branches = computed(() => [
  {
    key: 'sente', side: 'L', color: C.sente, branch: 'work/sente', company: 'Sente S.A.', logo: senteLogo, wide: true,
    entries: [{
      role: t('Młodszy programista / konsultant', 'Junior Programmer / Consultant'),
      date: '09.2026 – 10.2026',
      desc: t(
        'Zgłoszenia i poprawki w ERP Teneum: logistyka, finanse, integracja z KSeF. Własne narzędzie w PowerShellu do przełączania testowych baz.',
        'Change requests and fixes in the Teneum ERP: logistics, finance, KSeF e-invoicing. Own PowerShell tool for switching test databases.'
      ),
      techs: ['C++ (VCL)', 'C#', 'Firebird SQL'],
      note: t('Zwolniony z powodu redukcji etatów.', 'Let go due to staff reductions.'),
      noteLink: {
        href: 'https://www.linkedin.com/in/minislel/details/recommendations/',
        label: t('Rekomendacja od kierownika zespołu', 'Recommendation from my team lead'),
      },
    }],
    df: '09/2026', dm: '10/2026',
  },
  {
    key: 'maxima', side: 'L', color: C.maxima, branch: 'work/maxima', company: 'Maxima Consulting', logo: maximaLogo, wide: true,
    entries: [
      {
        role: 'Junior .NET Engineer',
        date: '01.2026 – 06.2026',
        desc: t(
          'Produkcyjny kod .NET (REST API) w międzynarodowym projekcie WMS dla klienta z USA. Własna biblioteka APM w Hangfire.',
          'Production .NET code (REST API) on an international WMS project for a US client. A custom APM library for Hangfire.'
        ),
        techs: ['C# / .NET', 'Hangfire & APM', 'Datadog'],
      },
      {
        role: 'Software Engineer Intern',
        date: '10.2025 – 12.2025',
        desc: t(
          'Onboarding w dużym projekcie korporacyjnym: REST API, Git, codzienny Scrum.',
          'Onboarding on a large enterprise project: REST API, Git, daily Scrum.'
        ),
        techs: ['C# / .NET', 'REST API'],
      },
    ],
    df: '10/2025', dm: '06/2026',
  },
  {
    key: 'wsei', side: 'R', color: C.wsei, branch: 'edu/wsei', company: 'WSEI w Krakowie', logo: wseiLogo, open: true,
    entries: [
      {
        role: t('Informatyka stosowana (inż.)', 'Applied Computer Science (B.Eng.)'),
        date: t('10.2023 – wiosna 2027', '10.2023 – spring 2027'),
        desc: t('Studia niestacjonarne: web, backend (.NET) i bazy danych.', 'Part-time studies: web, backend (.NET) and databases.'),
        techs: ['C# / .NET', 'ASP.NET MVC'],
      },
      {
        role: t('Samorząd studencki', 'Student council'),
        desc: t(
          'Współorganizowałem hackathony i kino plenerowe, reprezentowałem uczelnię na targach edukacyjnych.',
          'Co-organised hackathons and an open-air cinema, represented the university at education fairs.'
        ),
        techs: [],
      },
    ],
    df: '10/2023',
  },
  {
    key: 'zsp', side: 'R', color: C.zsp, branch: 'edu/zsp', company: 'ZSP w Krynicy-Zdroju', logo: zspLogo,
    entries: [{
      role: t('Technik informatyk', 'IT Technician'),
      date: '09.2018 – 05.2022',
      desc: t(
        'Tu się zaczęło: rozkręcanie PC-tów, Windows Server, pierwsze linijki w PHP i C++.',
        'Where it started: taking PCs apart, Windows Server, first lines of PHP and C++.'
      ),
      techs: ['Windows Server', 'C++'],
    }],
    df: '09/2018', dm: '05/2022',
  },
  {
    // desktop only: fills the empty left side next to zsp, not in MOBILE_ORDER
    key: 'spzoz', side: 'L', color: C.spzoz, branch: 'work/spzoz-internship', company: t('Szpital SPZOZ w Krynicy-Zdroju', 'SPZOZ Hospital, Krynica-Zdrój'), logo: spzozLogo,
    entries: [{
      role: t('Praktykant IT', 'IT Intern'),
      date: '02.2021 – 03.2021',
      desc: t(
        'Helpdesk w środowisku szpitalnym, inwentaryzacja sprzętu i wsparcie użytkowników. Piktogramy i infografiki w Adobe i MS Office.',
        'Helpdesk in a hospital environment, hardware inventory and end-user support. Pictograms and infographics in Adobe and MS Office.'
      ),
      techs: ['Helpdesk', 'Linux', 'Hardware', 'Adobe'],
    }],
    df: '02/2021', dm: '03/2021',
  },
]);

// on a single rail the order is simply newest start first; spzoz is left out to save scrolling
const MOBILE_ORDER = ['sente', 'maxima', 'wsei', 'zsp'];

const desktop = ref(true);
const ordered = computed(() =>
  desktop.value ? branches.value : MOBILE_ORDER.map((k) => branches.value.find((b) => b.key === k))
);

function footText(b) {
  return b.open
    ? t(`PR otwarty ${b.df} · merge: wiosna 2027`, `PR opened ${b.df} · merge: spring 2027`)
    : t(`PR otwarty ${b.df} · zmergowany ${b.dm}`, `PR opened ${b.df} · merged ${b.dm}`);
}

// ── shared geometry helpers ─────────────────────────────────────────────
function rounded(points, r) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i];
    const [ax, ay] = points[i - 1];
    const [bx, by] = points[i + 1];
    const la = Math.hypot(ax - px, ay - py), lb = Math.hypot(bx - px, by - py);
    const ra = Math.min(r, la / 2), rb = Math.min(r, lb / 2);
    const p1 = [px + ((ax - px) / la) * ra, py + ((ay - py) / la) * ra];
    const p2 = [px + ((bx - px) / lb) * rb, py + ((by - py) / lb) * rb];
    d += ` L${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Q${px} ${py} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  const last = points[points.length - 1];
  return d + ` L${last[0]} ${last[1]}`;
}

// ── layout ──────────────────────────────────────────────────────────────
const graphEl = ref(null);
const cardEls = {};
const lay = ref(null);
const drawn = ref({});
const mainOn = ref(false);

// hovering a card lights up its branch and the other way round (mouse and keyboard only,
// on touch a tap would leave the rest of the graph dimmed while scrolling)
const hovered = ref(null);
function enter(key, e) {
  if (!e || e.pointerType === 'mouse') hovered.value = key;
}
function leave(key) {
  if (hovered.value === key) hovered.value = null;
}

function setCard(key, el) {
  if (el) cardEls[key] = el;
}

// desktop constants
const COL = 240;
const MX = COL / 2;
const D = 46;
const RAD = 9;
const HEADY = 78;
const PAD = 18;

function layoutDesktop() {
  const h = {};
  for (const b of branches.value) {
    const el = cardEls[b.key];
    if (!el) return null;
    h[b.key] = el.offsetHeight;
  }
  const p = {};
  p.sente = { ym: HEADY + 54 };
  p.sente.yf = p.sente.ym + 2 * D + h.sente + PAD;
  p.maxima = { ym: p.sente.yf + 72 };
  p.maxima.yf = p.maxima.ym + 2 * D + h.maxima + PAD;
  p.wsei = { yf: p.maxima.yf + 60 };
  p.zsp = { ym: p.wsei.yf + 72 };
  p.spzoz = { ym: p.zsp.ym + 44 };
  p.spzoz.yf = p.spzoz.ym + 2 * D + Math.max(40, h.spzoz - 2 * D + PAD);
  p.zsp.yf = Math.max(p.zsp.ym + 2 * D + h.zsp + PAD, p.spzoz.yf + 56);
  const root = p.zsp.yf + 34;

  const items = branches.value.map((b) => {
    const left = b.side === 'L';
    const lx = left ? MX - D : MX + D;
    const { ym, yf } = p[b.key];
    const top = b.open ? Math.round((HEADY + yf - D) / 2 - h[b.key] / 2) : ym + D;
    const pts = b.open
      ? [[MX, yf], [lx, yf - D], [lx, HEADY - 46]]
      : [[MX, ym], [lx, ym + D], [lx, yf - D], [MX, yf]];
    // draw from the fork upwards so the animation reads like git history
    if (!b.open) pts.reverse();
    return {
      key: b.key,
      color: b.color,
      open: !!b.open,
      left, lx, ym, yf, top,
      d: rounded(pts, RAD),
      cy: top + 30,
      cx1: left ? 0 : lx,
      cx2: left ? lx : COL,
      // dates sit on the branch's own side, clear of the other lanes
      labelX: left ? MX - 10 : MX + 10,
      anchor: left ? 'end' : 'start',
      df: b.df,
      dm: b.dm,
    };
  });
  const lowest = Math.max(...items.map((i) => i.top + h[i.key]));
  return { mode: 'd', items, root, H: Math.max(root + 40, lowest + 24) };
}

// mobile constants
const MX0 = 9;
const MD = 20;

function layoutMobile() {
  const wrap = graphEl.value;
  const base = wrap.getBoundingClientRect().top;
  const items = ordered.value.map((b) => {
    const el = cardEls[b.key];
    const r = el.getBoundingClientRect();
    const top = r.top - base;
    const bottom = top + r.height;
    const fork = bottom + 14;
    const merge = top - 14;
    const dotY = top + 30;
    if (b.open) {
      const lane = MX0 + MD * 2;
      return {
        key: b.key, color: b.color, open: true, lane, dotY,
        d: rounded([[MX0, fork], [lane, fork - MD * 2], [lane, top]], 7),
        tail: `M${lane} ${top} L${lane} 34`,
      };
    }
    const lane = MX0 + MD;
    return {
      key: b.key, color: b.color, lane, dotY,
      d: rounded([[MX0, fork], [lane, fork - MD], [lane, merge + MD], [MX0, merge]], 7),
    };
  });
  return { mode: 'm', items, H: wrap.offsetHeight };
}

let raf = 0;
// Desktop cards are absolutely positioned, which the browser's scroll anchoring
// cannot follow (it even jumped the page during a language switch). So when cards
// above the screen change height, keep the card being read in the same spot.
function anchorCard() {
  if (lay.value?.mode !== 'd') return null;
  const gTop = graphEl.value.getBoundingClientRect().top;
  if (gTop >= 0) return null;
  // the card nearest the middle of the screen is the one being read
  const mid = window.innerHeight / 2;
  let best = null;
  let bestDist = Infinity;
  for (const el of Object.values(cardEls)) {
    if (!el.isConnected) continue;
    const top = gTop + el.offsetTop;
    const bottom = top + el.offsetHeight;
    if (bottom <= 0 || top >= window.innerHeight) continue;
    const dist = mid < top ? top - mid : mid > bottom ? mid - bottom : 0;
    if (dist < bestDist) { best = el; bestDist = dist; }
  }
  return best;
}

function relayout() {
  raf = 0;
  if (!graphEl.value) return;
  const anchor = desktop.value ? anchorCard() : null;
  const before = anchor?.offsetTop;
  const next = desktop.value ? layoutDesktop() : layoutMobile();
  if (next) lay.value = next;
  if (anchor) {
    nextTick(() => {
      const d = anchor.offsetTop - before;
      if (d) window.scrollBy(0, d);
    });
  }
}
function schedule() {
  if (!raf) raf = requestAnimationFrame(relayout);
}

function cardStyle(b) {
  const s = { '--c': b.color };
  if (desktop.value) {
    const it = lay.value?.mode === 'd' ? lay.value.items.find((i) => i.key === b.key) : null;
    if (it) s.top = it.top + 'px';
    else s.visibility = 'hidden';
  }
  return s;
}

// ── observers ───────────────────────────────────────────────────────────
let mq = null;
let ro = null;
let io = null;
let mainIo = null;

function observeAll() {
  ro?.disconnect();
  io?.disconnect();
  if (graphEl.value) {
    ro.observe(graphEl.value);
    if (!mainOn.value) mainIo.observe(graphEl.value);
  }
  Object.values(cardEls).forEach((el) => {
    ro.observe(el);
    io.observe(el);
  });
}

function onMq(e) {
  desktop.value = e.matches;
  lay.value = null;
  nextTick(() => { observeAll(); schedule(); });
}

onMounted(() => {
  mq = window.matchMedia('(min-width: 981px)');
  desktop.value = mq.matches;
  mq.addEventListener('change', onMq);
  ro = new ResizeObserver(schedule);
  mainIo = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        mainOn.value = true;
        mainIo.disconnect();
      }
    },
    { rootMargin: '0px 0px -20% 0px' }
  );
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const key = e.target.dataset.key;
        if (key) drawn.value = { ...drawn.value, [key]: true };
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.15 }
  );
  nextTick(() => {
    // no schedule() here: the ResizeObserver reports every card right after the first
    // layout, and measuring before that would force the whole page to lay out early
    observeAll();
    document.fonts?.ready.then(schedule);
  });
});

watch(locale, () => nextTick(schedule));

onUnmounted(() => {
  mq?.removeEventListener('change', onMq);
  ro?.disconnect();
  io?.disconnect();
  mainIo?.disconnect();
  if (raf) cancelAnimationFrame(raf);
});
</script>

<template>
  <section id="doswiadczenie" class="section tone-green">
    <div class="wrap">
      <SectionHead index="02" :title="t('Doświadczenie i edukacja', 'Experience & education')" hint="git log --graph" />

      <p v-if="desktop" class="legend mono" v-reveal>
        <span><i class="lg-fork"></i>{{ t('fork z maina', 'fork from main') }}</span>
        <span><i class="lg-merge"></i>{{ t('merge do maina', 'merge into main') }}</span>
        <span><i class="lg-pr"></i>{{ t('otwarty PR, jeszcze niezmergowany', 'open PR, not merged yet') }}</span>
      </p>

      <div
        ref="graphEl"
        :class="['graph', desktop ? 'is-desktop' : 'is-mobile', { dim: hovered }]"
        :style="desktop && lay?.mode === 'd' ? { height: lay.H + 'px' } : null"
      >
        <!-- Desktop: centred main rail -->
        <svg
          v-if="desktop && lay?.mode === 'd'"
          class="g-svg g-center"
          :width="COL"
          :height="lay.H"
          :viewBox="`0 0 ${COL} ${lay.H}`"
          aria-hidden="true"
        >
          <path :d="`M${MX} ${HEADY} L${MX} ${lay.root}`" :class="['rail', 'main', { on: mainOn }]" pathLength="1" />
          <circle :cx="MX" :cy="HEADY" r="7" class="head" :class="{ on: mainOn }" />
          <text :x="MX - 12" :y="HEADY - 16" text-anchor="end" class="lbl strong">main</text>
          <text :x="MX + 12" :y="HEADY - 16" class="lbl strong">HEAD</text>
          <text :x="MX" :y="lay.root + 22" text-anchor="middle" class="lbl">init</text>

          <g v-for="b in lay.items" :key="b.key" :style="{ '--bc': b.color }" :class="{ hl: hovered === b.key }">
            <path :d="b.d" :class="['rail', 'branch', { on: drawn[b.key] }]" pathLength="1" />
            <line :x1="b.cx1" :y1="b.cy" :x2="b.cx2" :y2="b.cy" :class="['tick', { on: drawn[b.key] }]" />
            <template v-if="b.open">
              <circle :cx="b.lx" :cy="HEADY - 52" r="6" :class="['pr-tip', { on: drawn[b.key] }]" />
              <text :x="b.lx + 14" :y="HEADY - 56" :class="['lbl', 'strong', 'fade', { on: drawn[b.key] }]" :style="{ fill: b.color }">PR #1 · open</text>
              <text :x="b.lx + 14" :y="HEADY - 38" :class="['lbl', 'fade', { on: drawn[b.key] }]">{{ t('merge: wiosna 2027', 'merge: spring 2027') }}</text>
            </template>
            <template v-else>
              <circle :cx="MX" :cy="b.ym" r="5.5" :class="['merge', { on: drawn[b.key] }]" />
              <text :x="b.labelX" :y="b.ym - 10" :text-anchor="b.anchor" :class="['lbl', 'fade', { on: drawn[b.key] }]">{{ b.dm }}</text>
            </template>
            <circle :cx="MX" :cy="b.yf" r="6" :class="['fork', { on: drawn[b.key] }]" />
            <text :x="b.labelX" :y="b.yf + 20" :text-anchor="b.anchor" :class="['lbl', 'fade', { on: drawn[b.key] }]">{{ b.df }}</text>
            <path :d="b.d" class="hit" @pointerenter="enter(b.key, $event)" @pointerleave="leave(b.key)" />
          </g>
        </svg>

        <!-- Mobile: rail on the left -->
        <svg
          v-if="!desktop && lay?.mode === 'm'"
          class="g-svg g-left"
          width="64"
          :height="lay.H"
          :viewBox="`0 0 64 ${lay.H}`"
          aria-hidden="true"
        >
          <text :x="MX0 - 4" y="0" class="lbl top">main</text>
          <path :d="`M${MX0} 22 L${MX0} ${lay.H - 4}`" :class="['rail', 'main', { on: mainOn }]" pathLength="1" />
          <g v-for="b in lay.items" :key="b.key" :style="{ '--bc': b.color }" :class="{ hl: hovered === b.key }">
            <path :d="b.d" :class="['rail', 'branch', { on: drawn[b.key] }]" pathLength="1" />
            <path v-if="b.tail" :d="b.tail" :class="['rail', 'tail', { on: drawn[b.key] }]" />
            <circle :cx="b.lane" :cy="b.dotY" r="5" :class="['node', { on: drawn[b.key], open: b.open }]" />
            <path :d="b.d" class="hit" @pointerenter="enter(b.key, $event)" @pointerleave="leave(b.key)" />
          </g>
        </svg>

        <article
          v-for="b in ordered"
          :key="b.key"
          :ref="(el) => setCard(b.key, el)"
          :data-key="b.key"
          :class="['xp', 'xp-' + b.side.toLowerCase(), { on: drawn[b.key], open: b.open, hl: hovered === b.key }]"
          :style="cardStyle(b)"
          @pointerenter="enter(b.key, $event)"
          @pointerleave="leave(b.key)"
          @focusin="enter(b.key)"
          @focusout="leave(b.key)"
        >
          <header class="xp-head">
            <span :class="['xp-logo', { wide: b.wide, icon: !b.logo }]">
              <img v-if="b.logo" :src="b.logo" :alt="b.company" loading="lazy" />
              <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="b.icon"></svg>
            </span>
            <div class="xp-title">
              <span class="xp-branch mono">{{ b.branch }}</span>
              <h3><span class="hdr">{{ b.company }}</span></h3>
            </div>
          </header>

          <div v-for="(e, i) in b.entries" :key="i" class="xp-entry">
            <div class="xp-role-row">
              <span class="xp-role"><span class="hdr">{{ e.role }}</span></span>
              <span v-if="e.date" class="xp-date mono">{{ e.date }}</span>
            </div>
            <p class="xp-desc">{{ e.desc }}</p>
            <p v-if="e.note" class="xp-note">
              {{ e.note }}
              <a v-if="e.noteLink" :href="e.noteLink.href" target="_blank" rel="noopener noreferrer" class="u-link">{{ e.noteLink.label }} <span class="arr" aria-hidden="true">↗</span></a>
            </p>
            <ul v-if="e.techs.length" class="xp-tags">
              <li v-for="tech in e.techs" :key="tech" class="tag">
                <span class="tag-ico" v-html="getTechIconMarkup(tech)"></span>{{ tech }}
              </li>
            </ul>
          </div>

          <footer :class="['xp-foot', 'mono', { open: b.open }]">
            <span v-if="b.open" class="pr-ring" aria-hidden="true"></span>{{ footText(b) }}
          </footer>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: .5rem 1.75rem;
  margin: -1.5rem 0 2.5rem;
  font-size: .8rem;
  color: var(--text-3);
}
.legend span { display: inline-flex; align-items: center; gap: .5rem; }
.legend i { display: inline-block; width: 10px; height: 10px; border-radius: 50%; }
.lg-fork { background: var(--accent); }
.lg-merge { border: 2px solid var(--accent); }
.lg-pr { width: 18px !important; height: 0 !important; border-radius: 0 !important; border-top: 2px dashed var(--accent); }

.graph { position: relative; }
.is-desktop { overflow-anchor: none; }
/* on mobile the cards are in normal flow and anchoring works, as long as it does not latch onto the lines */
.g-svg { overflow-anchor: none; }

/* ── svg ─────────────────────────────────────── */
.g-svg { position: absolute; top: 0; overflow: visible; pointer-events: none; }
.g-center { left: 50%; margin-left: -120px; }
.g-left { left: 0; }

.lbl {
  font-family: var(--font-mono);
  font-size: 11.5px;
  fill: var(--text-3);
}
.lbl.strong { fill: var(--accent); font-weight: 600; }
.lbl.top { dominant-baseline: hanging; }
.fade { opacity: 0; transition: opacity .3s var(--ease) .5s; }
.fade.on { opacity: 1; }

.rail { fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.rail.main {
  stroke: var(--accent);
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 1.3s var(--ease);
}
.rail.branch {
  stroke: var(--bc);
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset .7s var(--ease) .1s;
}
.rail.on { stroke-dashoffset: 0; }
.rail.tail {
  stroke: var(--bc);
  stroke-dasharray: 3 6;
  opacity: 0;
  transition: opacity .4s var(--ease) .6s;
}
.rail.tail.on { opacity: .8; animation: march 1.2s linear infinite; }
@keyframes march { to { stroke-dashoffset: -9; } }

/* the open-PR lane on desktop continues dashed above HEAD */
.is-desktop .rail.branch { stroke-dasharray: 1; }

.tick {
  stroke: var(--bc);
  stroke-width: 1.5;
  stroke-dasharray: 2 4;
  opacity: 0;
  transition: opacity .3s var(--ease) .55s;
}
.tick.on { opacity: .7; }

.head, .fork, .merge, .pr-tip, .node {
  transform-box: fill-box;
  transform-origin: center;
  transform: scale(0);
  transition: transform .3s var(--ease-out) .45s;
}
.head { fill: var(--accent); transition-delay: .1s; }
.fork { fill: var(--bc); }
.merge, .pr-tip, .node { fill: var(--bg); stroke: var(--bc); stroke-width: 2; }
.node.open { fill: var(--bc); }
.pr-tip { transition-delay: .7s; }
.on.head, .on.fork, .on.merge, .on.pr-tip, .on.node { transform: scale(1); }

/* ── hover link between a card and its branch ── */
.hit { fill: none; stroke: transparent; stroke-width: 18; pointer-events: stroke; }
.g-svg g { transition: opacity .3s var(--ease); }
.graph.dim .g-svg g:not(.hl) { opacity: .2; }
.rail.branch { transition: stroke-dashoffset .7s var(--ease) .1s, stroke-width .3s var(--ease); }
.g-svg g.hl .rail.branch { stroke-width: 3.5; }
/* a veil instead of opacity, so the card's own reveal transition stays untouched */
.xp::after {
  content: '';
  position: absolute;
  inset: -2px -1px -1px;
  border-radius: inherit;
  background: var(--bg);
  opacity: 0;
  pointer-events: none;
  transition: opacity .3s var(--ease);
}
.graph.dim .xp:not(.hl)::after { opacity: .6; }

/* ── cards ───────────────────────────────────── */
.xp {
  background: var(--surface);
  border: 1px solid var(--line);
  border-top: 2px solid var(--c);
  border-radius: var(--r);
  padding: 1.4rem 1.5rem 1.1rem;
  opacity: 0;
  transition:
    opacity .25s var(--ease) .1s, transform .35s var(--ease-out) .1s, border-color .3s, background-color .3s,
    scale .55s var(--spring), translate .55s var(--spring), box-shadow .4s var(--ease);
}
/* hovered card pops toward you; scale/translate stay separate from the reveal transform */
.xp.hl {
  z-index: 2;
  scale: 1.03;
  translate: 0 -4px;
  border-color: var(--line-2);
  border-top-color: var(--c);
  box-shadow: 0 22px 44px -22px rgba(0, 0, 0, .85);
}
.xp.hl .xp-logo { animation: logo-pop .55s var(--spring); }
@keyframes logo-pop {
  40% { transform: rotate(-6deg) scale(1.08); }
}
.xp:hover { background: var(--surface-2); border-color: var(--line-2); border-top-color: var(--c); }
.xp.on { opacity: 1; transform: none; }

.is-desktop .xp { position: absolute; width: calc(50% - 120px); }
.is-desktop .xp-l { left: 0; transform: translateX(-18px); }
.is-desktop .xp-r { right: 0; transform: translateX(18px); }
.is-desktop .xp.on { transform: none; }

.is-mobile { padding-left: 64px; display: flex; flex-direction: column; gap: 48px; padding-top: 44px; }
.is-mobile .xp { position: relative; transform: translateX(-12px); padding: 1.15rem 1.1rem 1rem; }
.is-mobile .xp.on { transform: none; }

.xp-head { display: flex; align-items: center; gap: .9rem; }
.xp-logo {
  width: 44px; height: 44px; flex: none;
  border-radius: var(--r);
  background: var(--logo-tile) var(--hdr-white) center / cover no-repeat;
  display: grid; place-items: center;
  padding: 5px;
  overflow: hidden;
}
html[data-theme='light'] .xp-logo { box-shadow: inset 0 0 0 1px var(--line); }
.xp-logo.wide { width: 74px; padding: 6px 8px; }
.xp-logo.icon { background: transparent; border: 1px solid var(--c); color: var(--c); padding: 10px; }
.xp-logo img, .xp-logo svg { width: 100%; height: 100%; object-fit: contain; }
.xp-title { min-width: 0; }
.xp-branch { display: block; font-size: .78rem; color: var(--c); }
h3 {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.xp-entry { margin-top: 1.1rem; }
.xp-entry + .xp-entry { padding-top: 1.1rem; border-top: 1px dashed var(--line-2); }
.xp-role-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .15rem 1rem; align-items: baseline; }
.xp-role { font-weight: 600; }
.xp-date { font-size: .78rem; color: var(--text-2); }
.xp-desc { margin-top: .45rem; color: var(--text-2); font-size: .95rem; }
.xp-note {
  margin-top: .7rem;
  padding: .55rem .75rem;
  border-left: 2px solid var(--c);
  background: var(--bg-2);
  font-size: .9rem;
  color: var(--text-2);
}
.xp-note .u-link { color: var(--c); font-weight: 500; }
.xp-tags { display: flex; flex-wrap: wrap; gap: .4rem; margin-top: .8rem; }
.tag-ico { display: flex; }
.tag-ico :deep(svg), .tag-ico :deep(img) { width: 14px; height: 14px; }

.xp-foot {
  display: flex;
  align-items: center;
  gap: .55rem;
  margin-top: 1.1rem;
  padding-top: .8rem;
  border-top: 1px solid var(--line);
  font-size: .76rem;
  color: var(--text-3);
}
.xp-foot.open { color: var(--c); }
/* the git-flavoured footer is a desktop nicety, on a phone it is just more scrolling */
@media (max-width: 980px) { .xp-foot { display: none; } }
.pr-ring { width: 10px; height: 10px; border: 2px solid currentColor; border-radius: 50%; }
</style>
