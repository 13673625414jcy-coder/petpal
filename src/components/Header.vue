<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

const navItems = [
  { name: '首页', path: '/' },
  { name: '功能特性', path: '/features' },
  { name: '解决方案', path: '/solutions' },
  { name: '价格方案', path: '/pricing' },
  { name: '联系与预约', path: '/contact' },
];

const isMenuOpen = ref(false);
</script>

<template>
  <header class="header">
    <div class="container header-content">
      <router-link to="/" class="logo">
        <span class="logo-icon">🐾</span>
        <span class="logo-text">PetPal</span>
      </router-link>

      <nav class="desktop-nav">
        <ul>
          <li v-for="item in navItems" :key="item.name">
            <router-link :to="item.path" :class="{ active: route.path === item.path }">
              {{ item.name }}
            </router-link>
          </li>
        </ul>
      </nav>

      <div class="actions">
        <router-link to="/login" class="btn-text">登录</router-link>
        <router-link to="/login" class="btn-primary">注册</router-link>
      </div>

      <button class="mobile-menu-btn" @click="isMenuOpen = !isMenuOpen">
        <span class="menu-icon">☰</span>
      </button>
    </div>
  </header>
</template>

<style scoped lang="scss">
.header {
  background-color: rgba(15, 13, 11, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-color);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 100;

  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--text-primary);
    text-decoration: none;

    .logo-icon {
      font-size: 1.8rem;
    }
  }

  .desktop-nav {
    ul {
      display: flex;
      gap: 2rem;
      list-style: none;

      a {
        color: var(--text-secondary);
        font-weight: 500;
        transition: color 0.2s;
        text-decoration: none;

        &:hover, &.active {
          color: var(--primary-color);
        }
      }
    }
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .btn-text {
    background: none;
    color: var(--text-primary);
    font-weight: 600;
    padding: 0.5rem 1rem;
    
    &:hover {
      color: var(--primary-color);
    }
  }

  .btn-primary {
    background-color: var(--primary-color);
    color: #0F0D0B;
    padding: 0.5rem 1.2rem;
    border-radius: var(--radius-md);
    font-weight: 700;
    transition: all 0.2s;

    &:hover {
      background-color: var(--primary-dark);
      transform: translateY(-1px);
    }
  }

  .mobile-menu-btn {
    display: none;
    background: none;
    color: var(--text-primary);
    font-size: 1.5rem;
  }

  @media (max-width: 768px) {
    .desktop-nav, .actions {
      display: none;
    }
    .mobile-menu-btn {
      display: block;
    }
  }
}
</style>
