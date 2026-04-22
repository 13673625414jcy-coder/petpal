<script setup lang="ts">
import iconChartUp from '@/assets/icon-chart-up.svg';
import iconMoney from '@/assets/icon-money.svg';
import iconHeart from '@/assets/icon-heart.svg';

interface Stat {
  id: number;
  label: string;
  value: string;
  growth: string;
  icon: string;
}

const stats: Stat[] = [
  { id: 1, label: '效率提升', value: '45%', growth: '+15% 诊断速度', icon: iconChartUp },
  { id: 2, label: '投资回报增长', value: '3.2x', growth: '+22% 年收入', icon: iconMoney },
  { id: 3, label: '客户忠诚度', value: '99%', growth: '+5% 留存率', icon: iconHeart },
];
</script>

<template>
  <section class="social-proof-section">
    <div class="container">
      <div class="stats-grid">
        <div v-for="stat in stats" :key="stat.id" class="stat-card">
          <div class="stat-label">{{ stat.label }}</div>
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-growth">
            <img :src="stat.icon" class="growth-icon" alt="" />
            <span class="growth-text">{{ stat.growth }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.social-proof-section {
  padding: 0 0 80px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.stat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  transition: transform 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: rgba(255, 255, 255, 0.12);
  }
}

.stat-label {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 8px;
  font-weight: 500;
}

.stat-value {
  font-size: 48px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
  margin-bottom: 16px;
  letter-spacing: -0.02em;
}

.stat-growth {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: rgba(34, 197, 94, 0.1);
  border-radius: 999px;
  
  .growth-icon {
    width: 12px;
    height: 12px;
  }
  
  .growth-text {
    color: #4ADE80;
    font-size: 12px;
    font-weight: 600;
  }
}
</style>
