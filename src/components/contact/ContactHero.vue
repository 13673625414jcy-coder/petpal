<script setup lang="ts">
</script>

<template>
  <section class="contact-hero">
    <div class="container hero-content">
      <!-- Tag -->
      <div class="hero-tag">
        <span class="tag-text">联系我们</span>
      </div>

      <!-- Heading -->
      <h1 class="hero-title">
        开始您的<br />
        <span class="highlight">数字化转型之旅</span>
      </h1>

      <!-- Description -->
      <p class="hero-desc">
        无论您有任何疑问或需要个性化演示，我们的专家团队随时为您提供帮助。
      </p>
    </div>
  </section>
</template>

<style scoped lang="scss">
.contact-hero {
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

  @media (max-width: 768px) {
    font-size: 16px;
  }
}
</style>
