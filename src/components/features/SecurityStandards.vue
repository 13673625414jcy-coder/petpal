<script setup lang="ts">
const standards = [
  { name: 'SOC2 TYPE II', icon: '🛡️' },
  { name: 'HIPAA COMPLIANT', icon: '🏥' },
  { name: 'AES-256 ENCRYPTION', icon: '🔐' },
  { name: 'ISO 27001', icon: '📋' }
];
</script>

<template>
  <section class="security-standards">
    <div class="container">
      <h2 class="section-title">企业级安全标准</h2>
      <div class="standards-grid">
        <div v-for="std in standards" :key="std.name" class="standard-item">
          <div class="standard-icon">{{ std.icon }}</div>
          <span class="standard-name">{{ std.name }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.security-standards {
  padding: 80px 0;
  background-color: var(--bg-color);
  text-align: center;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.section-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.2em;
  margin-bottom: 48px;
}

.standards-grid {
  display: flex;
  justify-content: center;
  gap: 64px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 32px;
  }
}

.standard-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  opacity: 0.6;
  transition: opacity 0.3s;

  &:hover {
    opacity: 1;
  }
}

.standard-icon {
  font-size: 32px;
}

.standard-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
}
</style>
