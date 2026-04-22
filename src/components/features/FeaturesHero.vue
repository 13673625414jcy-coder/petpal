<script setup lang="ts">
import BaseButton from '../BaseButton.vue'; // Correct path to BaseButton
import iconAiChip from '@/assets/features/icon-ai-chip.svg';
import heroVisualBg from '@/assets/features/hero-visual-bg.png';
</script>

<template>
  <section class="features-hero">
    <div class="container hero-content">
      <!-- Tag -->
      <div class="hero-tag">
        <img :src="iconAiChip" class="tag-icon" alt="" />
        <span class="tag-text">下一代 AI 宠物业务管理平台</span>
      </div>

      <!-- Heading -->
      <h1 class="hero-title">
        重新定义您的<br />
        <span class="highlight">宠物业务管理体验</span>
      </h1>

      <!-- Description -->
      <p class="hero-desc">
        利用 AI 洞察与自动化流程，打造高效的数智化宠物门店管理生态。从库存预测到全生命周期客户关怀，一切尽在掌握。
      </p>

      <!-- Actions -->
      <div class="hero-actions">
        <BaseButton variant="primary">开始 14 天免费试用</BaseButton>
        <BaseButton variant="secondary">预约演示</BaseButton>
      </div>

      <!-- Hero Visual -->
      <div class="hero-visual">
        <div class="visual-gradient"></div>
        <img :src="heroVisualBg" alt="Professional Vet" class="visual-image" />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.features-hero {
  padding: 80px 0;
  text-align: center;
  background-color: var(--bg-color);
  overflow: hidden;
}

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  background: rgba(244, 140, 37, 0.1);
  border: 1px solid rgba(244, 140, 37, 0.2);
  border-radius: 999px;
  margin-bottom: 24px;

  .tag-icon {
    width: 16px;
    height: 16px;
  }

  .tag-text {
    color: var(--primary-color);
    font-size: 14px;
    font-weight: 600;
  }
}

.hero-title {
  font-size: 56px;
  font-weight: 900;
  line-height: 1.1;
  color: var(--text-primary);
  margin-bottom: 24px;
  letter-spacing: -0.02em;

  .highlight {
    background: linear-gradient(90deg, #F48C25 0%, #EA580C 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (max-width: 768px) {
    font-size: 40px;
  }
}

.hero-desc {
  font-size: 20px;
  line-height: 1.6;
  color: var(--text-secondary);
  max-width: 800px;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
}

.hero-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 64px;
  flex-wrap: wrap;
  justify-content: center;
}

.hero-visual {
  position: relative;
  width: 100%;
  max-width: 1024px;
  height: 500px;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  .visual-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.8;
  }

  .visual-gradient {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 50%;
    background: linear-gradient(to top, var(--bg-color), transparent);
    z-index: 1;
  }
}
</style>
