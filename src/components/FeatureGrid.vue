<script setup lang="ts">
import featureIcon1 from '@/assets/feature-icon-1.svg';
import featureIcon2 from '@/assets/feature-icon-2.svg';
import featureIcon3 from '@/assets/feature-icon-3.svg';

interface Feature {
  id: number;
  icon: string;
  title: string;
  description: string;
  linkText: string;
}

const features: Feature[] = [
  {
    id: 1,
    icon: featureIcon1,
    title: '智能库存管理',
    description: 'AI 驱动的库存管理，预测需求并自动补货，实现高效运营。',
    linkText: '了解更多'
  },
  {
    id: 2,
    icon: featureIcon2,
    title: '客户关系管理',
    description: '全方位洞察客户及其宠物。追踪医疗记录、偏好并实现自动化沟通。',
    linkText: '了解更多'
  },
  {
    id: 3,
    icon: featureIcon3,
    title: '数据分析仪表盘',
    description: '实时可视化业务数据，提供可操作的见解，助力明智决策。',
    linkText: '了解更多'
  }
];
</script>

<template>
  <section class="features-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-subtitle">价值主张</h2>
        <h3 class="section-title">企业级卓越性能</h3>
      </div>
      
      <div class="features-grid">
        <div v-for="feature in features" :key="feature.id" class="feature-card">
          <div class="icon-wrapper">
            <img :src="feature.icon" alt="" class="feature-icon" />
          </div>
          <h4 class="feature-title">{{ feature.title }}</h4>
          <p class="feature-desc">{{ feature.description }}</p>
          <a href="#" class="feature-link">
            {{ feature.linkText }}
            <span class="arrow">→</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.features-section {
  padding: 80px 0 120px;
}

.section-header {
  text-align: center;
  margin-bottom: 64px;
}

.section-subtitle {
  color: var(--primary-color);
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 12px;
}

.section-title {
  color: var(--text-primary);
  font-size: 36px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
}

.feature-card {
  background: #1A1612;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 40px 32px;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  
  &:hover {
    border-color: var(--primary-color);
    transform: translateY(-8px);
    box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5);
  }
}

.icon-wrapper {
  width: 56px;
  height: 56px;
  background: rgba(244, 140, 37, 0.1);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  
  .feature-icon {
    width: 32px;
    height: 32px;
  }
}

.feature-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.feature-desc {
  font-size: 16px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 24px;
  flex-grow: 1;
}

.feature-link {
  color: var(--primary-color);
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  
  .arrow {
    transition: transform 0.2s;
  }
  
  &:hover .arrow {
    transform: translateX(4px);
  }
}
</style>
