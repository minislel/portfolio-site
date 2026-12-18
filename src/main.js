import { createApp } from 'vue';
// fonts are bundled with the site, no request to Google
import '@fontsource-variable/bricolage-grotesque/standard.css';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/jetbrains-mono';
import './style.css';
import App from './App.vue';
import { vReveal } from './utils/reveal.js';

createApp(App).directive('reveal', vReveal).mount('#app');
