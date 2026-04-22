<script setup lang="ts">
// 价格方案页首屏组件
</script>

<template>
  <section class="pricing-hero">
    <div class="container hero-content">
      <div class="hero-tag">
        <span class="tag-text">价格方案</span>
      </div>

      <h1 class="hero-title">
        为您的宠物业务选择<br />
        <span class="highlight">最佳方案</span>
      </h1>

      <p class="hero-desc">
        无论您是独立宠物店还是连锁企业，PetPal Pro 都能提供专业的数字化管理工具，助您轻松管理业务。
      </p>

      <div class="billing-toggle">
        <span class="toggle-label">按月结算</span>
        <div class="toggle-switch active">
          <div class="switch-knob"></div>
        </div>
        <span class="toggle-label active">按年结算 <span class="discount-badge">省 20%</span></span>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.pricing-hero {
  padding: 120px 0 60px;
  text-align: center;
  background-color: var(--bg-color);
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
    font-size: 40px;
  }
}

.hero-desc {
  font-size: 18px;
  line-height: 1.6;
  color: var(--text-secondary);
  max-width: 700px;
  margin-bottom: 48px;
}

.billing-toggle {
  display: flex;
  align-items: center;
  gap: 16px;
}

.toggle-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);

  &.active {
    color: var(--text-primary);
  }
}

.discount-badge {
  background: rgba(244, 140, 37, 0.2);
  color: var(--primary-color);
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  margin-left: 4px;
}

.toggle-switch {
  width: 48px;
  height: 24px;
  background: #2D261F;
  border-radius: 999px;
  position: relative;
  cursor: pointer;

  &.active {
    background: var(--primary-color);
    .switch-knob {
      transform: translateX(24px);
    }
  }

  .switch-knob {
    width: 20px;
    height: 20px;
    background: white;
    border-radius: 50%;
    position: absolute;
    top: 2px;
    left: 2px;
    transition: transform 0.2s;
  }
}
</style>
