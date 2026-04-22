<script setup lang="ts">
import BaseButton from '../BaseButton.vue';
</script>

<template>
  <section class="final-cta">
    <div class="container">
      <div class="cta-card">
        <h2 class="cta-title">准备好升级您的门店了吗？</h2>
        <p class="cta-desc">加入全球 5,000+ 领先宠物机构，体验 AI 带来的管理变革。</p>
        <div class="cta-actions">
          <BaseButton variant="primary">开始 14 天免费试用</BaseButton>
          <BaseButton variant="secondary">联系专家</BaseButton>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.final-cta {
  padding: 100px 0 140px;
  background-color: var(--bg-color);
}

.cta-card {
  background: linear-gradient(135deg, #1A1612 0%, #0F0D0B 100%);
  border: 1px solid rgba(244, 140, 37, 0.2);
  border-radius: 32px;
  padding: 80px 40px;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(244, 140, 37, 0.05) 0%, transparent 70%);
    z-index: 0;
  }
}

.cta-title {
  font-size: 48px;
  font-weight: 900;
  color: var(--text-primary);
  margin-bottom: 24px;
  position: relative;
  z-index: 1;

  @media (max-width: 768px) {
    font-size: 32px;
  }
}

.cta-desc {
  font-size: 18px;
  color: var(--text-secondary);
  margin-bottom: 48px;
  position: relative;
  z-index: 1;
}

.cta-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
  position: relative;
  z-index: 1;
}
</style>
