<script setup lang="ts">
import ContactHero from '../components/contact/ContactHero.vue';
import ContactForm from '../components/contact/ContactForm.vue';
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
</script>

<template>
  <div class="contact-view">
    <Header />
    <main>
      <ContactHero />
      <ContactForm />
    </main>
    <Footer />
  </div>
</template>

<style scoped lang="scss">
.contact-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-color);
}
</style>
