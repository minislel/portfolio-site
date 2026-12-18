<script setup>
import { ref, onMounted } from 'vue';
import SiteNav from './components/SiteNav.vue';
import HeroSection from './components/HeroSection.vue';
import AboutSection from './components/AboutSection.vue';
import ExperienceGraph from './components/ExperienceGraph.vue';
import StackSection from './components/StackSection.vue';
import ProjectsSection from './components/ProjectsSection.vue';
import ExtrasSection from './components/ExtrasSection.vue';
import SiteFooter from './components/SiteFooter.vue';

// Nav and hero render first. Everything below the fold is added one section per frame right
// after the first paint, so the page shows up sooner and the main thread never gets stuck in
// one long task building the whole page.
const LAST = 6;
const stage = ref(0);
const afterPaint = (fn) => requestAnimationFrame(() => setTimeout(fn, 0));
onMounted(() => {
  const next = () => {
    stage.value++;
    if (stage.value < LAST) return afterPaint(next);
    // the browser could not jump to an #anchor that did not exist yet, so do it now
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) afterPaint(() => target.scrollIntoView());
  };
  afterPaint(next);
});
</script>

<template>
  <SiteNav />
  <main>
    <HeroSection />
    <AboutSection v-if="stage >= 1" />
    <ExperienceGraph v-if="stage >= 2" />
    <StackSection v-if="stage >= 3" />
    <ProjectsSection v-if="stage >= 4" />
    <ExtrasSection v-if="stage >= 5" />
  </main>
  <SiteFooter v-if="stage >= 6" />
</template>
