<script setup lang="ts">
import BaseButton from '../BaseButton.vue';
import iconCheckCircle from '@/assets/solutions/icon-check-circle.svg';

const plans = [
  {
    name: '专业版 (Professional)',
    price: '¥299',
    unit: '/月',
    desc: '适合成长中宠物护理店',
    features: ['最多 3 名员工账户', '智能预约管理系统', '客户关系管理 (CRM)', '库存追踪与提醒', '高级数据分析报告'],
    popular: false,
    btnVariant: 'secondary',
    btnText: '开始试用'
  },
  {
    name: '企业版 (Enterprise)',
    price: '¥599',
    unit: '/月',
    desc: '适合多门店与连锁品牌',
    features: ['无限制员工账户', '多门店同步管理', '高级营销自动化工具', '自定义报表与可视化', '专属技术支持 (24/7)'],
    popular: true,
    btnVariant: 'primary',
    btnText: '立即试用'
  },
  {
    name: '定制版 (Custom)',
    price: '联系我们',
    unit: '',
    desc: '为大型连锁打造的定制方案',
    features: ['定制化功能模块开发', '私有云部署选项', 'API 深度集成支持', '专属客户经理', '现场培训与技术支持'],
    popular: false,
    btnVariant: 'secondary',
    btnText: '联系销售'
  }
];
</script>

<template>
  <section class="pricing-plans">
    <div class="container">
      <div class="plans-grid">
        <div v-for="plan in plans" :key="plan.name" :class="['plan-card', { popular: plan.popular }]">
          <div v-if="plan.popular" class="popular-tag">最受欢迎</div>
          
          <div class="plan-header">
            <h3 class="plan-name">{{ plan.name }}</h3>
            <p class="plan-desc">{{ plan.desc }}</p>
          </div>

          <div class="plan-price">
            <span class="price-value">{{ plan.price }}</span>
            <span class="price-unit">{{ plan.unit }}</span>
          </div>

          <div class="plan-divider"></div>

          <ul class="feature-list">
            <li v-for="feature in plan.features" :key="feature" class="feature-item">
              <img :src="iconCheckCircle" alt="" class="check-icon" />
              <span>{{ feature }}</span>
            </li>
          </ul>

          <BaseButton :variant="plan.btnVariant as any" class="plan-btn">{{ plan.btnText }}</BaseButton>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.pricing-plans {
  padding: 60px 0 80px;
  background-color: var(--bg-color);
}

.plans-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  align-items: stretch;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 48px;
  }
}

.plan-card {
  background: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 48px 32px;
  position: relative;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;

  &.popular {
    border-color: var(--primary-color);
    background: linear-gradient(180deg, rgba(244, 140, 37, 0.05) 0%, var(--bg-card) 100%);
    box-shadow: 0 20px 40px -10px rgba(244, 140, 37, 0.1);
    transform: scale(1.02);
    z-index: 1;

    @media (max-width: 960px) {
      transform: none;
    }
  }

  &:hover {
    transform: translateY(-5px);
    border-color: var(--primary-color);
  }
}

.popular-tag {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--primary-color);
  color: #0F0D0B;
  font-size: 12px;
  font-weight: 700;
  padding: 4px 16px;
  border-radius: 999px;
  text-transform: uppercase;
}

.plan-header {
  margin-bottom: 32px;
  text-align: left;
}

.plan-name {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.plan-desc {
  font-size: 14px;
  color: var(--text-secondary);
}

.plan-price {
  margin-bottom: 32px;

  .price-value {
    font-size: 40px;
    font-weight: 900;
    color: var(--text-primary);
  }

  .price-unit {
    font-size: 16px;
    color: var(--text-secondary);
  }
}

.plan-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin-bottom: 32px;
}

.feature-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 48px;
  flex-grow: 1;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.4;

  .check-icon {
    width: 16px;
    height: 16px;
    margin-top: 2px;
    filter: invert(62%) sepia(61%) saturate(464%) hue-rotate(338deg) brightness(101%) contrast(96%);
  }
}

.plan-btn {
  width: 100%;
}
</style>
