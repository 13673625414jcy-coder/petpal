<script setup lang="ts">
import iconChartLine from '@/assets/features/icon-chart-line.svg';
import iconBox from '@/assets/features/icon-box.svg';
import iconRefresh from '@/assets/features/icon-refresh.svg';

const features = [
  {
    icon: iconBox,
    title: '智能补货建议',
    desc: 'AI 算法自动学习销售季节性规律，在缺货发生前 72 小时自动生成补货单，确保热门单品永不断货。'
  },
  {
    icon: iconRefresh,
    title: '多店库存实时同步',
    desc: '全渠道库存毫秒级同步。支持跨店调拨建议，根据各区域需求热度自动优化库存分布，降低积压风险。'
  }
];
</script>

<template>
  <section class="ai-forecasting">
    <div class="container">
      <div class="section-header">
        <div class="icon-wrapper">
          <img :src="iconChartLine" alt="" />
        </div>
        <h2 class="section-title">AI 驱动的动态需求预测</h2>
        <p class="section-desc">基于大数据分析，让您的库存周转效率提升 40% 以上。</p>
      </div>

      <div class="features-grid">
        <div v-for="feature in features" :key="feature.title" class="feature-card">
          <div class="card-icon-wrapper">
            <img :src="feature.icon" alt="" class="card-icon" />
          </div>
          <h3 class="card-title">{{ feature.title }}</h3>
          <p class="card-desc">{{ feature.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.ai-forecasting {
  padding: 80px 0;
  background-color: var(--bg-color);
}

.section-header {
  text-align: center;
  margin-bottom: 64px;
  display: flex;
  flex-direction: column;
  align-items: center;

  .icon-wrapper {
    width: 48px;
    height: 48px;
    background: rgba(244, 140, 37, 0.1);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 24px;
    
    img {
      width: 24px;
      height: 24px;
    }
  }
}

.section-title {
  font-size: 36px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.section-desc {
  font-size: 18px;
  color: var(--text-secondary);
  max-width: 600px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.feature-card {
  background: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 40px;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: var(--primary-color);
  }
}

.card-icon-wrapper {
  width: 64px;
  height: 64px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;

  .card-icon {
    width: 32px;
    height: 32px;
  }
}

.card-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.card-desc {
  font-size: 16px;
  line-height: 1.6;
  color: var(--text-secondary);
}
</style>
