<script setup lang="ts">
import HeroSection from '../components/HeroSection.vue';
import SocialProof from '../components/SocialProof.vue';
import FeatureGrid from '../components/FeatureGrid.vue';
import CallToAction from '../components/CallToAction.vue';
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
</script>

<template>
  <div class="home-view">
    <Header />
    <main>
      <HeroSection />
      <SocialProof />
      <FeatureGrid />
      <CallToAction />
    </main>
    <Footer />
  </div>
</template>

<style scoped lang="scss">
.home-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-color);
}
</style>
