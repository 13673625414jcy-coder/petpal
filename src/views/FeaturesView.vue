<script setup lang="ts">
import FeaturesHero from '../components/features/FeaturesHero.vue';
import AIForecasting from '../components/features/AIForecasting.vue';
import AutomatedWorkflow from '../components/features/AutomatedWorkflow.vue';
import Telemedicine from '../components/features/Telemedicine.vue';
import SecurityStandards from '../components/features/SecurityStandards.vue';
import FeaturesFinalCTA from '../components/features/FeaturesFinalCTA.vue';
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
</script>

<template>
  <div class="features-view">
    <Header />
    <main>
      <FeaturesHero />
      <AIForecasting />
      <AutomatedWorkflow />
      <Telemedicine />
      <SecurityStandards />
      <FeaturesFinalCTA />
    </main>
    <Footer />
  </div>
</template>

<style scoped lang="scss">
.features-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-color);
}
</style>
