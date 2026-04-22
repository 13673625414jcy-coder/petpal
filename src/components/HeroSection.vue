<script setup lang="ts">
import BaseButton from './BaseButton.vue';
import iconPlay from '@/assets/icon-play.svg';
import iconTag from '@/assets/icon-tag.svg';
import dashboardPreview from '@/assets/dashboard-preview.png';

const heroData = {
  tag: '新推出：AI 智能诊断 v2.0',
  title: '宠业管理的未来',
  description: '用我们的一站式高端 SaaS 平台，全面提升您的宠物医院或门店。\n体验前所未有的运营效率与行业领先的投资回报。',
  primaryAction: '免费开始使用',
  secondaryAction: '查看产品演示'
};
</script>

<template>
  <section class="hero-section">
    <div class="hero-bg-gradient"></div>
    
    <div class="container content-wrapper">
      <!-- Tag -->
      <div class="tag-container">
        <div class="tag">
          <img :src="iconTag" class="tag-icon" alt="" />
          <span class="tag-text">{{ heroData.tag }}</span>
        </div>
      </div>

      <!-- Heading -->
      <h1 class="hero-title">{{ heroData.title }}</h1>

      <!-- Description -->
      <p class="hero-desc">{{ heroData.description }}</p>

      <!-- Actions -->
      <div class="hero-actions">
        <BaseButton variant="primary">{{ heroData.primaryAction }}</BaseButton>
        <BaseButton variant="secondary" :icon="iconPlay">{{ heroData.secondaryAction }}</BaseButton>
      </div>

      <!-- Dashboard Preview -->
      <div class="dashboard-preview">
        <div class="preview-glow"></div>
        <div class="preview-container">
          <div class="preview-header">
            <div class="window-controls">
              <span></span><span></span><span></span>
            </div>
          </div>
          <div class="preview-image-wrapper">
            <img :src="dashboardPreview" alt="Dashboard Preview" class="preview-image" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.hero-section {
  position: relative;
  padding: 128px 0 80px;
  overflow: hidden;
  background: radial-gradient(circle at 50% 0%, rgba(244, 140, 37, 0.15) 0%, rgba(244, 140, 37, 0) 70%);
}

.content-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  z-index: 1;
  position: relative;
}

/* Tag Styles */
.tag-container {
  margin-bottom: 32px;
}

.tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 12px;
  background: rgba(244, 140, 37, 0.1);
  border: 1px solid rgba(244, 140, 37, 0.2);
  border-radius: 9999px;
  
  .tag-icon {
    width: 8px;
    height: 8px;
  }

  .tag-text {
    color: var(--primary-color);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    line-height: 1.33;
  }
}

/* Typography */
.hero-title {
  font-size: 96px;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.05em;
  color: var(--text-primary);
  margin-bottom: 48px;
  max-width: 900px;

  @media (max-width: 768px) {
    font-size: 48px;
    margin-bottom: 32px;
  }
}

.hero-desc {
  font-size: 20px;
  font-weight: 400;
  line-height: 1.6;
  color: var(--text-secondary);
  max-width: 700px;
  margin-bottom: 80px;
  white-space: pre-line;

  @media (max-width: 768px) {
    font-size: 16px;
    margin-bottom: 48px;
  }
}

/* Actions */
.hero-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 80px;
  flex-wrap: wrap;
  justify-content: center;
}

/* Dashboard Preview */
.dashboard-preview {
  position: relative;
  width: 100%;
  max-width: 1160px;
  border-radius: var(--radius-lg);
  perspective: 1000px;
}

.preview-glow {
  position: absolute;
  top: -4px;
  left: -4px;
  right: -4px;
  bottom: -4px;
  background: linear-gradient(90deg, var(--primary-color) 0%, var(--primary-dark) 100%);
  opacity: 0.2;
  filter: blur(8px);
  border-radius: var(--radius-lg);
  z-index: -1;
}

.preview-container {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: 0px 25px 50px -12px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
}

.preview-header {
  height: 40px;
  background: #18181B;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  padding: 0 16px;

  .window-controls {
    display: flex;
    gap: 6px;

    span {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      
      &:nth-child(1) { background-color: rgba(239, 68, 68, 0.5); }
      &:nth-child(2) { background-color: rgba(234, 179, 8, 0.5); }
      &:nth-child(3) { background-color: rgba(34, 197, 94, 0.5); }
    }
  }
}

.preview-image-wrapper {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%; /* 16:9 Aspect Ratio placeholder */
  background: rgba(255, 255, 255, 0.05);
}

.preview-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.9;
}
</style>
