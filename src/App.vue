<script setup>
import SiteNav from './components/SiteNav.vue';
import HeroSection from './components/HeroSection.vue';
import AboutSection from './components/AboutSection.vue';
import ExperienceGraph from './components/ExperienceGraph.vue';
import StackSection from './components/StackSection.vue';
import ProjectsSection from './components/ProjectsSection.vue';
import ExtrasSection from './components/ExtrasSection.vue';
import SiteFooter from './components/SiteFooter.vue';
</script>

<template>
  <SiteNav />
  <main>
    <HeroSection />
    <AboutSection />
    <ExperienceGraph />
    <StackSection />
    <ProjectsSection />
    <ExtrasSection />
  </main>
  <SiteFooter />
</template>
