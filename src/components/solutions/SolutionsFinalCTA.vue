<script setup lang="ts">
import BaseButton from '../BaseButton.vue';
</script>

<template>
  <section class="solutions-final-cta">
    <div class="container">
      <div class="cta-card">
        <h2 class="cta-title">准备好升级您的生意了吗？</h2>
        <p class="cta-desc">
          联系我们的资深顾问，获取量身定制的宠物行业数字化转型白皮书，并预约 14 天免费试用。
        </p>
        <div class="cta-actions">
          <BaseButton variant="primary">立即预约免费演示</BaseButton>
          <BaseButton variant="secondary">下载行业解决方案 PDF</BaseButton>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.solutions-final-cta {
  padding: 100px 0 140px;
  background-color: var(--bg-color);
}

.cta-card {
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.cta-title {
  font-size: 48px;
  font-weight: 900;
  color: var(--text-primary);
  margin-bottom: 24px;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 32px;
  }
}

.cta-desc {
  font-size: 18px;
  line-height: 1.6;
  color: var(--text-secondary);
  margin-bottom: 48px;
}

.cta-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}
</style>
