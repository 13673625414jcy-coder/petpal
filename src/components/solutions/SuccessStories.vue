<script setup lang="ts">

const caseStudies = [
  {
    title: '宠爱有家中心医院',
    quote: '“自从引入 PetPal Pro 以后，我们的挂号等待时间缩短了 40%，且医生可以更专注于诊疗工作而非录入病历。”',
    stats: [
      { label: '运营效率提升', value: '+40%' },
      { label: '管理成本降低', value: '-30%' }
    ],
    image: 'https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?w=500&auto=format&fit=crop&q=60' // Medical case placeholder
  },
  {
    title: 'Misty 宠物美学沙龙',
    quote: '“智能预约系统帮我们完全消除了预约重叠的尴尬，高端客户对我们的专业化数字化系统评价很高。”',
    stats: [
      { label: '预约成功率', value: '95%' },
      { label: '会员复购率提升', value: '65%' }
    ],
    image: 'https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?w=500&auto=format&fit=crop&q=60' // Grooming case placeholder
  }
];
</script>

<template>
  <section class="success-stories">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">成功案例</h2>
        <div class="trust-bar">
          <span class="trust-count">500+</span>
          <span class="trust-text">领先机构选择 PetPal Pro</span>
        </div>
      </div>

      <div class="stories-grid">
        <div v-for="story in caseStudies" :key="story.title" class="story-card">
          <div class="card-image-box">
            <img :src="story.image" :alt="story.title" class="story-image" />
          </div>
          
          <div class="card-content">
            <div class="rating">★★★★★</div>
            <h3 class="story-title">{{ story.title }}</h3>
            <p class="story-quote">{{ story.quote }}</p>
            
            <div class="stats-row">
              <div v-for="stat in story.stats" :key="stat.label" class="stat-item">
                <span class="stat-value">{{ stat.value }}</span>
                <span class="stat-label">{{ stat.label }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.success-stories {
  padding: 80px 0;
  background-color: var(--bg-color);
}

.section-header {
  text-align: center;
  margin-bottom: 64px;
}

.section-title {
  font-size: 36px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.trust-bar {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 8px 20px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.trust-count {
  font-size: 18px;
  font-weight: 700;
  color: var(--primary-color);
}

.trust-text {
  font-size: 14px;
  color: var(--text-secondary);
}

.stories-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
}

.story-card {
  background: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 32px;
  display: flex;
  gap: 32px;
  align-items: center;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: var(--primary-color);
  }

  @media (max-width: 600px) {
    flex-direction: column;
    text-align: center;
    padding: 24px;
  }
}

.card-image-box {
  width: 140px;
  height: 140px;
  flex-shrink: 0;
  border-radius: 16px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.05);

  .story-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.8;
  }
}

.card-content {
  flex-grow: 1;
}

.rating {
  color: var(--primary-color);
  margin-bottom: 12px;
  letter-spacing: 2px;
}

.story-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.story-quote {
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-secondary);
  font-style: italic;
  margin-bottom: 24px;
}

.stats-row {
  display: flex;
  gap: 32px;

  @media (max-width: 600px) {
    justify-content: center;
  }
}

.stat-item {
  display: flex;
  flex-direction: column;

  .stat-value {
    font-size: 20px;
    font-weight: 700;
    color: var(--primary-color);
  }

  .stat-label {
    font-size: 12px;
    color: var(--text-secondary);
  }
}
</style>
