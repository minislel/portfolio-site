<script setup>
import { computed, ref, onUnmounted } from 'vue';
import SectionHead from './SectionHead.vue';
import { useLocale } from '../utils/useLocale.js';

const { t } = useLocale();

const facts = computed(() => [
  { k: t('Rola', 'Role'), v: t('Backend developer .NET (głównie), ale chętnie wchodzę w inne technologie', '.NET backend developer (mainly), happy to step into other tech') },
  { k: t('Baza', 'Based in'), v: t('Kraków, rodzinnie okolice Krynicy-Zdroju', 'Kraków, family roots near Krynica-Zdrój') },
  { k: t('Studia', 'Studies'), v: t('Informatyka stosowana (inż.), WSEI / DSW IDEIS. Obrona wiosną 2027', 'Applied Computer Science (B.Eng.), WSEI / DSW IDEIS. The big ending in spring 2027') },
  { k: t('Języki', 'Languages'), v: t('Polski ojczysty, Angielski C1', 'Polish Native, English C1') },
]);

const EMAIL = 'marcin4kt@gmail.com';
// idle | copied | failed
const copyState = ref('idle');
let resetTimer = null;
async function copyEmail() {
  clearTimeout(resetTimer);
  try {
    if (!navigator.clipboard) throw new Error('no clipboard');
    await navigator.clipboard.writeText(EMAIL);
    copyState.value = 'copied';
  } catch {
    copyState.value = 'failed';
  }
  resetTimer = setTimeout(() => { copyState.value = 'idle'; }, 2600);
}
onUnmounted(() => clearTimeout(resetTimer));

const ICONS = {
  github: '<path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" fill="currentColor" stroke="none"/>',
  linkedin: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z" fill="currentColor" stroke="none"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  cv: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5"/><path d="M12 11v6m-3-3 3 3 3-3"/>',
};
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

      <div id="kontakt" class="contact" v-reveal>
        <div class="ct-head">
          <h3><span class="hdr">{{ t('Kontakt i sociale', 'Contact & socials') }}</span></h3>
          <p>{{ t('Masz ofertę, projekt albo pytanie? Najszybciej złapiesz mnie mailowo.', 'Got an offer, a project or a question? Email is the fastest way to reach me.') }}</p>
        </div>
        <ul class="ct-grid">
          <li>
            <a class="tile" href="https://github.com/minislel" target="_blank" rel="noopener noreferrer">
              <span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true" v-html="ICONS.github"></svg></span>
              <span class="txt"><span class="lbl"><span class="hdr">GitHub</span></span><span class="val mono">minislel</span></span>
              <span class="arr" aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a class="tile" href="https://linkedin.com/in/minislel" target="_blank" rel="noopener noreferrer">
              <span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true" v-html="ICONS.linkedin"></svg></span>
              <span class="txt"><span class="lbl"><span class="hdr">LinkedIn</span></span><span class="val mono">minislel</span></span>
              <span class="arr" aria-hidden="true">↗</span>
            </a>
          </li>
          <li class="mail-li">
            <div class="tile tile-mail">
              <a class="mail-link" :href="'mailto:' + EMAIL">
                <span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="ICONS.mail"></svg></span>
                <span class="txt"><span class="lbl"><span class="hdr">E-mail</span></span><span class="val mono">{{ EMAIL }}</span></span>
              </a>
              <button class="copy mono" :class="copyState" type="button" @click="copyEmail" aria-live="polite">
                <template v-if="copyState === 'copied'">{{ t('skopiowano', 'copied') }}</template>
                <template v-else-if="copyState === 'failed'">{{ t('nie wyszło', 'failed') }}</template>
                <template v-else>{{ t('kopiuj', 'copy') }}</template>
              </button>
            </div>
          </li>
          <li>
            <a class="tile" href="/CV_Marcin_Swiderski.pdf" download="CV_Marcin_Swiderski.pdf">
              <span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="ICONS.cv"></svg></span>
              <span class="txt"><span class="lbl"><span class="hdr">{{ t('Pobierz CV', 'Download CV') }}</span></span><span class="val mono">PDF</span></span>
              <span class="arr" aria-hidden="true">↓</span>
            </a>
          </li>
        </ul>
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

/* ── contact card ───────────────────────────── */
.contact {
  margin-top: clamp(3rem, 6vw, 4.5rem);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  padding: clamp(1.4rem, 3vw, 2rem);
}
.ct-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: .5rem 2rem; }
.ct-head h3 {
  font-family: var(--font-display);
  font-size: 1.45rem;
  font-weight: 650;
  letter-spacing: -0.02em;
}
.ct-head p { color: var(--text-2); font-size: .95rem; }
.ct-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: .75rem;
  margin-top: 1.4rem;
}
.ct-grid .mail-li { grid-column: span 1; }
.tile {
  display: flex;
  align-items: center;
  gap: .85rem;
  height: 100%;
  padding: .9rem 1rem;
  background: var(--bg-2);
  border: 1px solid var(--line);
  border-radius: var(--r);
  transition: border-color .25s, background-color .25s, transform .35s var(--ease-out);
}
a.tile:hover, .tile-mail:hover { border-color: var(--accent); background: #25282e; }
a.tile:hover { transform: translateY(-2px); }
.ico {
  width: 40px; height: 40px; flex: none;
  display: grid; place-items: center;
  border-radius: var(--r-sm);
  border: 1px solid var(--line-2);
  color: var(--accent);
}
.ico svg { width: 20px; height: 20px; }
.txt { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.lbl { font-weight: 600; }
.val { font-size: .78rem; color: var(--text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.arr { color: var(--text-3); transition: transform .35s var(--ease-out), color .25s; }
a.tile:hover .arr { color: var(--accent); transform: translate(2px, -2px); }

.tile-mail { padding-right: .6rem; }
.mail-link { display: flex; align-items: center; gap: .85rem; min-width: 0; flex: 1; }
.copy {
  flex: none;
  font-size: .72rem;
  padding: .35rem .55rem;
  border: 1px solid var(--line-2);
  border-radius: var(--r-sm);
  color: var(--text-2);
  transition: border-color .2s, color .2s;
}
.copy:hover { border-color: var(--accent); color: var(--accent); }
.copy.copied { border-color: var(--green); color: var(--green); }
.copy.failed { border-color: var(--yellow); color: var(--yellow); }

/* one row on wide screens: the hovered tile takes more room, the others give it up.
   No gap between items (padding instead), so the pointer never falls between tiles
   while they move. */
@media (min-width: 1081px) and (hover: hover) {
  .ct-grid { display: flex; gap: 0; }
  .ct-grid > li {
    flex: 1 1 0;
    min-width: 0;
    padding-right: .75rem;
    transition: flex-grow .5s var(--ease-out);
  }
  .ct-grid > li:last-child { padding-right: 0; }
  .ct-grid > li:hover, .ct-grid > li:focus-within { flex-grow: 1.9; }
}
@media (max-width: 1080px) {
  .ct-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 860px) {
  .about { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
  .ct-grid { grid-template-columns: 1fr; }
}
@media (max-width: 480px) {
  .fact { grid-template-columns: 1fr; gap: .25rem; }
}
</style>
