<script setup lang="ts">
const steps = [
  {
    number: '1',
    title: '精准顾客入会',
    desc: '智能营销导流通过全渠道序列 LBS 自动推送，实现低成本获客。'
  },
  {
    number: '2',
    title: '个性化关怀提醒',
    desc: '基于宠物档案，自动发送个性化健康建议与疫苗提醒。'
  },
  {
    number: '3',
    title: '云端管理成长体系',
    desc: 'AI 分析消费习惯，自动生成忠诚度计划与终身档案，提升终身价值。'
  }
];
</script>

<template>
  <section class="automated-workflow">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">自动化全生命周期工作流</h2>
        <p class="section-desc">从初次进店到终身忠诚，AI 帮您打理每一处细节。</p>
      </div>

      <div class="workflow-steps">
        <div class="connector-line"></div>
        <div v-for="step in steps" :key="step.number" class="step-item">
          <div class="step-number-wrapper">
            <div class="step-number">{{ step.number }}</div>
          </div>
          <h3 class="step-title">{{ step.title }}</h3>
          <p class="step-desc">{{ step.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.automated-workflow {
  padding: 100px 0;
  background-color: var(--bg-color);
  text-align: center;
}

.section-header {
  margin-bottom: 80px;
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
}

.workflow-steps {
  display: flex;
  justify-content: space-between;
  position: relative;
  max-width: 1000px;
  margin: 0 auto;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 48px;
    align-items: center;
  }
}

.connector-line {
  position: absolute;
  top: 30px;
  left: 10%;
  right: 10%;
  height: 2px;
  background: linear-gradient(90deg, rgba(244, 140, 37, 0) 0%, var(--primary-color) 50%, rgba(244, 140, 37, 0) 100%);
  z-index: 0;

  @media (max-width: 768px) {
    display: none;
  }
}

.step-item {
  flex: 1;
  position: relative;
  z-index: 1;
  padding: 0 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.step-number-wrapper {
  width: 60px;
  height: 60px;
  background: var(--bg-card);
  border: 2px solid var(--primary-color);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  box-shadow: 0 0 20px rgba(244, 140, 37, 0.3);
}

.step-number {
  font-size: 24px;
  font-weight: 900;
  color: var(--primary-color);
}

.step-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.step-desc {
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-secondary);
}
</style>
