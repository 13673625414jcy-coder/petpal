<script setup lang="ts">
const faqs = [
  {
    q: '我可以随时取消订阅吗？',
    a: '当然，您可以随时取消月度订阅。按年付费服务在服务周期结束前有效。'
  },
  {
    q: '是否提供数据迁移服务？',
    a: '是的，我们的专家团队可以帮您从主流系统平滑迁移数据。企业版以上用户享受免费迁移。'
  },
  {
    q: '如何开始 14 天免费试用？',
    a: '只需点击页面上方的“免费开始试用”，填写基本资料即可立即体验全部高级功能，无需绑定信用卡。'
  }
];
</script>

<template>
  <section class="pricing-faq">
    <div class="container">
      <h2 class="section-title">常见问题</h2>
      
      <div class="faq-list">
        <div v-for="faq in faqs" :key="faq.q" class="faq-item">
          <h3 class="faq-question">{{ faq.q }}</h3>
          <p class="faq-answer">{{ faq.a }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.pricing-faq {
  padding: 80px 0;
  background-color: var(--bg-color);
}

.section-title {
  font-size: 32px;
  font-weight: 700;
  text-align: center;
  color: var(--text-primary);
  margin-bottom: 64px;
}

.faq-list {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.faq-item {
  background: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 32px;
}

.faq-question {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.faq-answer {
  font-size: 15px;
  line-height: 1.6;
  color: var(--text-secondary);
}
</style>
