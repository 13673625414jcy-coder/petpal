<script setup lang="ts">
import BaseButton from './BaseButton.vue';
import ctaImage from '@/assets/cta-vet-professional.png';
import iconShieldCheck from '@/assets/icon-shield-check.svg';
import iconCheck from '@/assets/icon-check.svg';

const features = [
  '实时营收归因',
  '自动化客户触达触发',
  '智能排期优化'
];
</script>

<template>
  <section class="cta-section">
    <div class="container cta-container">
      <!-- Image Side -->
      <div class="image-wrapper">
        <div class="image-bg-blur"></div>
        <img :src="ctaImage" alt="Veterinary Professional" class="main-image" />
        
        <!-- Floating Compliance Card -->
        <div class="compliance-card">
          <div class="icon-box">
            <img :src="iconShieldCheck" alt="" />
          </div>
          <div class="card-content">
            <span class="card-label">符合 HIPAA 合规标准</span>
            <span class="card-title">企业级安全保障</span>
          </div>
        </div>
      </div>

      <!-- Content Side -->
      <div class="content-wrapper">
        <h2 class="section-title">数据驱动洞察，<br />助力高端增长</h2>
        <p class="section-desc">
          拒绝盲目决策。我们的预测分析引擎在业务表现发生前识别趋势，助您精准扩张。
        </p>
        
        <ul class="feature-list">
          <li v-for="feature in features" :key="feature" class="feature-item">
            <img :src="iconCheck" class="check-icon" alt="" />
            <span>{{ feature }}</span>
          </li>
        </ul>

        <BaseButton variant="secondary" class="cta-btn">探索分析功能</BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.cta-section {
  padding: 128px 0;
  overflow: hidden;
}

.cta-container {
  display: flex;
  align-items: center;
  gap: 80px;

  @media (max-width: 960px) {
    flex-direction: column;
    gap: 64px;
  }
}

/* Image Side */
.image-wrapper {
  position: relative;
  width: 512px;
  height: 512px;
  flex-shrink: 0;

  @media (max-width: 600px) {
    width: 100%;
    height: auto;
    aspect-ratio: 1;
  }
}

.image-bg-blur {
  position: absolute;
  top: -40px;
  left: -40px;
  width: 160px;
  height: 160px;
  background: rgba(244, 140, 37, 0.2);
  filter: blur(64px);
  border-radius: 50%;
  z-index: -1;
}

.main-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 24px;
  box-shadow: 0px 25px 50px -12px rgba(0, 0, 0, 0.25);
  background: rgba(255, 255, 255, 0.05); /* Placeholder while loading */
}

.compliance-card {
  position: absolute;
  bottom: 40px;
  right: -40px;
  background: rgba(45, 38, 31, 0.4);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(244, 140, 37, 0.3);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 10px 30px -5px rgba(0, 0, 0, 0.3);

  @media (max-width: 600px) {
    right: 20px;
    bottom: 20px;
  }
}

.icon-box {
  width: 48px;
  height: 48px;
  background: rgba(244, 140, 37, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  
  img {
    width: 24px;
    height: 24px;
  }
}

.card-content {
  display: flex;
  flex-direction: column;
}

.card-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 4px;
}

.card-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
}

/* Content Side */
.content-wrapper {
  flex: 1;
}

.section-title {
  font-size: 48px;
  font-weight: 700;
  line-height: 1.1;
  color: var(--text-primary);
  margin-bottom: 24px;
  
  @media (max-width: 768px) {
    font-size: 36px;
  }
}

.section-desc {
  font-size: 18px;
  line-height: 1.6;
  color: var(--text-secondary);
  margin-bottom: 32px;
  max-width: 500px;
}

.feature-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 40px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #E2E8F0;
  font-size: 16px;

  .check-icon {
    width: 20px;
    height: 20px;
  }
}

.cta-btn {
  border-color: var(--primary-color);
  color: var(--primary-color);
  
  &:hover {
    background: rgba(244, 140, 37, 0.1);
  }
}
</style>
