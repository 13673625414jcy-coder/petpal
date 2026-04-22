<template>
  <div class="layout-container">
    <!-- Narrow Sidebar -->
    <div class="sidebar">
      <div class="logo-area">
        <el-icon :size="28" color="#e6a23c"><HelpFilled /></el-icon>
      </div>
      
      <div class="nav-menu">
        <router-link to="/workbench" class="nav-item" :class="{ active: activeMenu === '/workbench' }">
          <el-icon :size="24"><Monitor /></el-icon>
        </router-link>
        <router-link to="/medical" class="nav-item" :class="{ active: activeMenu === '/medical' }">
          <el-icon :size="24"><FirstAidKit /></el-icon>
        </router-link>
        <router-link to="/inventory" class="nav-item" :class="{ active: activeMenu === '/inventory' }">
          <el-icon :size="24"><Box /></el-icon>
        </router-link>
        <router-link to="/customer" class="nav-item" :class="{ active: activeMenu === '/customer' }">
          <el-icon :size="24"><User /></el-icon>
        </router-link>
        <router-link to="/stats" class="nav-item" :class="{ active: activeMenu === '/stats' }">
          <el-icon :size="24"><DataLine /></el-icon>
        </router-link>
      </div>
      
      <div class="bottom-actions">
        <div class="nav-item user-avatar">
          <span>DR</span>
        </div>
        <div class="nav-item">
          <el-icon :size="20"><Setting /></el-icon>
        </div>
      </div>
    </div>
    
    <!-- Main Content -->
    <div class="main-area">
      <router-view v-slot="{ Component }">
        <transition name="fade-transform" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Monitor, FirstAidKit, Box, User, DataLine, Setting, HelpFilled } from '@element-plus/icons-vue'

const route = useRoute()
const activeMenu = computed(() => route.path)
</script>

<style scoped lang="scss">
.layout-container {
  display: flex;
  height: 100vh;
  width: 100vw;
  background-color: var(--app-bg);
  color: var(--text-primary);
  overflow: hidden;
}

.sidebar {
  width: 72px;
  background-color: var(--sidebar-bg);
  border-right: 1px solid #2c2d33;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 0;
  z-index: 100;
  
  .logo-area {
    margin-bottom: 40px;
  }
  
  .nav-menu {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 24px;
    width: 100%;
    align-items: center;
  }
  
  .nav-item {
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    color: #606266;
    transition: all 0.3s;
    cursor: pointer;
    
    &:hover {
      background-color: rgba(255, 255, 255, 0.05);
      color: var(--text-primary);
    }
    
    &.active {
      background-color: rgba(230, 162, 60, 0.15);
      color: var(--brand-color);
    }
    
    &.user-avatar {
      background-color: #3c4048;
      color: #fff;
      font-size: 14px;
      font-weight: bold;
      margin-bottom: 16px;
      border-radius: 50%;
    }
  }
  
  .bottom-actions {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: auto;
  }
}

.main-area {
  flex: 1;
  overflow: hidden;
  position: relative;
}

/* Transitions */
.fade-transform-enter-active,
.fade-transform-leave-active {
  transition: all 0.3s ease;
}

.fade-transform-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-transform-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
