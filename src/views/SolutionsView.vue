<script setup lang="ts">
import SolutionsHero from '../components/solutions/SolutionsHero.vue';
import IndustrySolutions from '../components/solutions/IndustrySolutions.vue';
import SuccessStories from '../components/solutions/SuccessStories.vue';
import SolutionsFinalCTA from '../components/solutions/SolutionsFinalCTA.vue';
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
</script>

<template>
  <div class="solutions-view">
    <Header />
    <main>
      <SolutionsHero />
      <IndustrySolutions />
      <SuccessStories />
      <SolutionsFinalCTA />
    </main>
    <Footer />
  </div>
</template>

<style scoped lang="scss">
.solutions-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-color);
}
</style>
