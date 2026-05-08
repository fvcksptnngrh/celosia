<script setup>
import { nextTick, onMounted, onUnmounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import NavBar from './components/NavBar.vue';
import FooterSection from './components/FooterSection.vue';

gsap.registerPlugin(ScrollTrigger);

const route = useRoute();

onMounted(() => {
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
});

watch(
  () => route.fullPath,
  async () => {
    await nextTick();
    ScrollTrigger.refresh();
  }
);

onUnmounted(() => {
  ScrollTrigger.getAll().forEach((t) => t.kill());
});
</script>

<template>
  <NavBar />
  <main>
    <RouterView />
  </main>
  <FooterSection />
</template>

<style scoped>
main {
  position: relative;
  z-index: 1;
}
</style>
