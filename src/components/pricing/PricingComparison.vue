<script setup lang="ts">
import iconCheckCircle from '@/assets/solutions/icon-check-circle.svg';

const features = [
  { name: '每日预约量', pro: '100', enterprise: '无限制', custom: '无限制' },
  { name: '客户数据存储', pro: '1,000', enterprise: '无限制', custom: '无限制' },
  { name: '智能报表', pro: 'check', enterprise: 'check', custom: 'check' },
  { name: '多门店管理', pro: '—', enterprise: 'check', custom: 'check' },
  { name: '自定义 API 接入', pro: '—', enterprise: '—', custom: 'check' },
  { name: '数据安全备份', pro: '每周', enterprise: '每日', custom: '实时同步' }
];
</script>

<template>
  <section class="pricing-comparison">
    <div class="container">
      <h2 class="section-title">方案详细对比</h2>
      
      <div class="table-wrapper">
        <table class="comparison-table">
          <thead>
            <tr>
              <th>功能特性</th>
              <th>专业版</th>
              <th>企业版</th>
              <th>定制版</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="feature in features" :key="feature.name">
              <td class="feature-name">{{ feature.name }}</td>
              <td>
                <img v-if="feature.pro === 'check'" :src="iconCheckCircle" class="check-icon" alt="✓" />
                <span v-else>{{ feature.pro }}</span>
              </td>
              <td>
                <img v-if="feature.enterprise === 'check'" :src="iconCheckCircle" class="check-icon" alt="✓" />
                <span v-else>{{ feature.enterprise }}</span>
              </td>
              <td>
                <img v-if="feature.custom === 'check'" :src="iconCheckCircle" class="check-icon" alt="✓" />
                <span v-else>{{ feature.custom }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.pricing-comparison {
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

.table-wrapper {
  overflow-x: auto;
  background: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 24px;
}

.comparison-table {
  width: 100%;
  border-collapse: collapse;
  text-align: center;

  th {
    padding: 24px;
    font-size: 16px;
    font-weight: 700;
    color: var(--text-primary);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  td {
    padding: 24px;
    font-size: 14px;
    color: var(--text-secondary);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }

  .feature-name {
    text-align: left;
    font-weight: 600;
    color: var(--text-primary);
  }

  .check-icon {
    width: 20px;
    height: 20px;
    filter: invert(62%) sepia(61%) saturate(464%) hue-rotate(338deg) brightness(101%) contrast(96%);
  }
}
</style>
