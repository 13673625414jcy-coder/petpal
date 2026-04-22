<script setup lang="ts">
// Icons can be imported here once downloaded
const features = [
  {
    title: '高清视频顾问',
    desc: '内嵌 WebRTC 技术，支持高清实时视频问诊与远程观察。',
    icon: '📹'
  },
  {
    title: '云端同步病历',
    desc: '诊疗记录、影像资料、用药记录全平台实时同步，支持多终端同时访问。',
    icon: '☁️'
  }
];
</script>

<template>
  <section class="telemedicine">
    <div class="container telemedicine-container">
      <!-- Visual Side -->
      <div class="visual-side">
        <div class="phone-glow"></div>
        <div class="phone-mockup">
          <div class="phone-screen">
            <!-- Mock screen content -->
            <div class="live-tag">● LIVE</div>
          </div>
        </div>
      </div>

      <!-- Content Side -->
      <div class="content-side">
        <h2 class="section-title">远程医疗与数字化电子病历</h2>
        
        <div class="feature-items">
          <div v-for="feature in features" :key="feature.title" class="feature-item">
            <div class="icon-box">{{ feature.icon }}</div>
            <div class="text-box">
              <h3 class="feature-title">{{ feature.title }}</h3>
              <p class="feature-desc">{{ feature.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.telemedicine {
  padding: 120px 0;
  background-color: var(--bg-color);
}

.telemedicine-container {
  display: flex;
  align-items: center;
  gap: 80px;

  @media (max-width: 960px) {
    flex-direction: column;
    gap: 64px;
  }
}

.visual-side {
  position: relative;
  flex: 1;
  display: flex;
  justify-content: center;
}

.phone-glow {
  position: absolute;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(78, 205, 196, 0.2) 0%, transparent 70%);
  filter: blur(40px);
  z-index: 0;
}

.phone-mockup {
  width: 260px;
  height: 540px;
  background: #1A1612;
  border: 8px solid #2D261F;
  border-radius: 40px;
  position: relative;
  z-index: 1;
  box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.5);

  &::before {
    content: '';
    position: absolute;
    top: 15px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 5px;
    background: #333;
    border-radius: 10px;
  }
}

.phone-screen {
  position: absolute;
  top: 10px;
  left: 10px;
  right: 10px;
  bottom: 10px;
  background: linear-gradient(180deg, #243B55 0%, #141E30 100%);
  border-radius: 30px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.live-tag {
  position: absolute;
  top: 20px;
  right: 20px;
  background: #FF4B5C;
  color: white;
  font-size: 10px;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 4px;
}

.content-side {
  flex: 1;
}

.section-title {
  font-size: 36px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 48px;
  line-height: 1.2;
}

.feature-items {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.feature-item {
  display: flex;
  gap: 24px;
}

.icon-box {
  width: 48px;
  height: 48px;
  background: rgba(244, 140, 37, 0.1);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.feature-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.feature-desc {
  font-size: 16px;
  line-height: 1.6;
  color: var(--text-secondary);
}
</style>
