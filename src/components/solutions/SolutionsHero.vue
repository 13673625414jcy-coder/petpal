<script setup lang="ts">
import BaseButton from '../BaseButton.vue';
</script>

<template>
  <section class="solutions-hero">
    <div class="container hero-content">
      <!-- Tag -->
      <div class="hero-tag">
        <span class="tag-text">企业级 B2B 解决方案</span>
      </div>

      <!-- Heading -->
      <h1 class="hero-title">
        赋能宠物行业<br />
        <span class="highlight">数字化转型</span>
      </h1>

      <!-- Description -->
      <p class="hero-desc">
        专为宠物医院、高端美容沙龙及连锁零售店设计的全链路管理系统。提升效率，优化体验，驱动增长。
      </p>

      <!-- Actions -->
      <div class="hero-actions">
        <BaseButton variant="primary">免费预约演示</BaseButton>
        <BaseButton variant="secondary">了解更多内容</BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.solutions-hero {
  padding: 120px 0 80px;
  text-align: center;
  background-color: var(--bg-card);
  border-radius: 0 0 24px 24px;
}

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-tag {
  display: inline-flex;
  align-items: center;
  padding: 6px 16px;
  background: rgba(244, 140, 37, 0.1);
  border-radius: 999px;
  margin-bottom: 24px;

  .tag-text {
    color: var(--primary-color);
    font-size: 14px;
    font-weight: 600;
  }
}

.hero-title {
  font-size: 64px;
  font-weight: 900;
  line-height: 1.1;
  color: var(--text-primary);
  margin-bottom: 24px;
  letter-spacing: -0.02em;

  .highlight {
    color: var(--primary-color);
  }

  @media (max-width: 768px) {
    font-size: 48px;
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
  flex-wrap: wrap;
  justify-content: center;
}
</style>
