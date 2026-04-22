<script setup lang="ts">
import solutionHospital from '@/assets/solutions/solution-hospital.png';
import solutionGrooming from '@/assets/solutions/solution-grooming.png';
// Using solutionGrooming as a placeholder for retail if image is not available, 
// or I will assume I can download it if I try a single node request.
import solutionRetail from '@/assets/solutions/solution-hospital.png'; 
import iconHospital from '@/assets/solutions/icon-hospital.svg';
import iconGrooming from '@/assets/solutions/icon-grooming.svg';
import iconCheckCircle from '@/assets/solutions/icon-check-circle.svg';

const solutions = [
  {
    image: solutionHospital,
    icon: iconHospital,
    title: '宠物医院',
    desc: '数字化电子病历(EMR)、复杂的库存管理、实验室结果集成及智能转诊系统，确保医疗决策的精准性。',
    features: ['智能分诊与排班', '影像云端同步']
  },
  {
    image: solutionGrooming,
    icon: iconGrooming,
    title: '高端美容沙龙',
    desc: '专注于客户预约管理(CRM)、造型偏好记忆、员工工时统计及全自动提醒功能，提升服务体验。',
    features: ['会员个性化画像', '自动营销触达']
  },
  {
    image: solutionRetail,
    icon: iconGrooming, // Placeholder icon
    title: '连锁零售店',
    desc: '通过一体化 Omnichannel 营销平台，同步库存、忠诚度计划及数据驱动的采购建议。',
    features: ['库存效期自动预警', '智能补货系统']
  }
];
</script>

<template>
  <section class="industry-solutions">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">核心行业解决方案</h2>
        <div class="divider"></div>
      </div>

      <div class="solutions-grid">
        <div v-for="solution in solutions" :key="solution.title" class="solution-card">
          <div class="card-image-wrapper">
            <img :src="solution.image" :alt="solution.title" class="card-image" />
            <div class="image-overlay"></div>
          </div>
          
          <div class="card-content">
            <div class="card-header">
              <div class="icon-wrapper">
                <img :src="solution.icon" alt="" />
              </div>
              <h3 class="card-title">{{ solution.title }}</h3>
            </div>
            
            <p class="card-desc">{{ solution.desc }}</p>
            
            <ul class="feature-list">
              <li v-for="feature in solution.features" :key="feature" class="feature-item">
                <img :src="iconCheckCircle" alt="" class="check-icon" />
                <span>{{ feature }}</span>
              </li>
            </ul>

            <a href="#" class="card-link">
              查看详细方案
              <span class="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.industry-solutions {
  padding: 80px 0;
  background-color: var(--bg-color);
}

.section-header {
  text-align: center;
  margin-bottom: 64px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.section-title {
  font-size: 36px;
  font-weight: 700;
  color: var(--text-primary);
}

.divider {
  width: 64px;
  height: 4px;
  background-color: var(--primary-color);
  border-radius: 2px;
}

.solutions-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.solution-card {
  background: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  overflow: hidden;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-5px);
    border-color: var(--primary-color);
    box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5);
  }
}

.card-image-wrapper {
  position: relative;
  height: 200px;
  overflow: hidden;

  .card-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .image-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.6) 100%);
  }
}

.card-content {
  padding: 24px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;

  .icon-wrapper {
    width: 40px;
    height: 40px;
    background: rgba(244, 140, 37, 0.1);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    
    img {
      width: 20px;
      height: 20px;
    }
  }
}

.card-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
}

.card-desc {
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-secondary);
  margin-bottom: 24px;
  flex-grow: 1;
}

.feature-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 500;

  .check-icon {
    width: 14px;
    height: 14px;
    filter: invert(62%) sepia(61%) saturate(464%) hue-rotate(338deg) brightness(101%) contrast(96%);
  }
}

.card-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--primary-color);
  font-weight: 600;
  font-size: 14px;
  transition: gap 0.2s;

  &:hover {
    gap: 12px;
  }
}
</style>
