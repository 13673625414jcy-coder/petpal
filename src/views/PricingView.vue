<script setup lang="ts">
import PricingHero from '../components/pricing/PricingHero.vue';
import PricingPlans from '../components/pricing/PricingPlans.vue';
import PricingComparison from '../components/pricing/PricingComparison.vue';
import PricingFAQ from '../components/pricing/PricingFAQ.vue';
import BaseButton from '../components/BaseButton.vue';
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
</script>

<template>
  <div class="pricing-view">
    <Header />
    <main>
      <PricingHero />
      <PricingPlans />
      <PricingComparison />
      <PricingFAQ />
      
      <!-- Final CTA Section -->
      <section class="pricing-final-cta">
        <div class="container">
          <div class="cta-card">
            <h2 class="cta-title">准备好升级您的宠物店管理了吗？</h2>
            <p class="cta-desc">立即加入 5000+ 成功的宠物护理品牌</p>
            <div class="cta-actions">
              <BaseButton variant="primary">立即免费开始</BaseButton>
              <BaseButton variant="secondary">预约演示视频</BaseButton>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<style scoped lang="scss">
.pricing-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-color);
}

.pricing-final-cta {
  padding: 100px 0 140px;
  background-color: var(--bg-color);
}

.cta-card {
  background: linear-gradient(135deg, #F48C25 0%, #EA580C 100%);
  border-radius: 32px;
  padding: 80px 40px;
  text-align: center;
  color: #0F0D0B;
}

.cta-title {
  font-size: 48px;
  font-weight: 900;
  margin-bottom: 16px;
  
  @media (max-width: 768px) {
    font-size: 32px;
  }
}

.cta-desc {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 48px;
  opacity: 0.9;
}

.cta-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;

  :deep(.btn-primary) {
    background-color: white;
    color: #0F0D0B;
    &:hover {
      background-color: #f1f1f1;
    }
  }

  :deep(.btn-secondary) {
    background-color: rgba(0, 0, 0, 0.1);
    border-color: rgba(0, 0, 0, 0.2);
    color: #0F0D0B;
    &:hover {
      background-color: rgba(0, 0, 0, 0.2);
    }
  }
}
</style>
