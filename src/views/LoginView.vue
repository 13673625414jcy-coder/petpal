<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const loginForm = reactive({
  username: '',
  password: '',
  rememberMe: false
});

const errorMsg = ref('');
const isLoading = ref(false);

// 处理登录逻辑
const handleLogin = async () => {
  if (!loginForm.username || !loginForm.password) {
    errorMsg.value = '请输入账号和密码';
    return;
  }

  isLoading.value = true;
  errorMsg.value = '';

  // 模拟接口延迟
  setTimeout(() => {
    // 校验硬编码的账号密码
    if (loginForm.username === 'admin' && loginForm.password === '123456') {
      // 登录成功，存储状态（简单模拟）
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('user', JSON.stringify({ username: 'admin', role: 'administrator' }));
      
      // 跳转到工作台
      router.push('/workbench');
    } else {
      errorMsg.value = '账号或密码错误，请重试';
    }
    isLoading.value = false;
  }, 800);
};

const goToRegister = () => {
  // 目前暂未实现注册，可提示或跳转
  alert('注册功能开发中，请使用 admin/123456 直接登录');
};
</script>

<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <router-link to="/" class="logo">
            <span class="logo-icon">🐾</span>
            <span class="logo-text">PetPal</span>
          </router-link>
          <h1>欢迎回来</h1>
          <p class="subtitle">登录您的账号以管理宠物健康</p>
        </div>

        <form @submit.prevent="handleLogin" class="login-form">
          <div class="form-group">
            <label for="username">账号</label>
            <input 
              id="username"
              v-model="loginForm.username"
              type="text" 
              placeholder="请输入用户名 (admin)"
              :class="{ 'error': errorMsg }"
            />
          </div>

          <div class="form-group">
            <label for="password">密码</label>
            <input 
              id="password"
              v-model="loginForm.password"
              type="password" 
              placeholder="请输入密码 (123456)"
              :class="{ 'error': errorMsg }"
            />
          </div>

          <div class="form-options">
            <label class="checkbox-container">
              <input type="checkbox" v-model="loginForm.rememberMe">
              <span class="checkmark"></span>
              记住我
            </label>
            <a href="#" class="forgot-password">忘记密码？</a>
          </div>

          <div v-if="errorMsg" class="error-banner">
            {{ errorMsg }}
          </div>

          <button type="submit" class="btn-login" :disabled="isLoading">
            <span v-if="!isLoading">登录</span>
            <span v-else class="loader"></span>
          </button>
        </form>

        <div class="login-footer">
          <p>还没有账号？ <a @click="goToRegister" class="link-register">立即注册</a></p>
        </div>
      </div>
      
      <div class="login-decoration">
        <div class="decoration-content">
          <h2>专业的宠物医疗管理系统</h2>
          <p>加入 PetPal，为您的宠物提供最贴心的健康守护。</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-color);
  padding: 20px;
}

.login-container {
  display: flex;
  width: 100%;
  max-width: 1000px;
  background-color: var(--bg-card);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  border: 1px solid var(--border-color);
}

.login-card {
  flex: 1;
  padding: 60px 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 768px) {
    padding: 40px 30px;
  }
}

.login-header {
  margin-bottom: 40px;
  text-align: center;

  .logo {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 24px;

    .logo-icon {
      font-size: 2.2rem;
    }
  }

  h1 {
    font-size: 2rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 8px;
  }

  .subtitle {
    color: var(--text-secondary);
  }
}

.login-form {
  .form-group {
    margin-bottom: 20px;

    label {
      display: block;
      margin-bottom: 8px;
      font-size: 0.9rem;
      color: var(--text-secondary);
    }

    input {
      width: 100%;
      padding: 12px 16px;
      background-color: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      color: var(--text-primary);
      font-size: 1rem;
      transition: all 0.2s;

      &:focus {
        outline: none;
        border-color: var(--primary-color);
        background-color: rgba(255, 255, 255, 0.08);
      }

      &.error {
        border-color: #ef4444;
      }
    }
  }
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  font-size: 0.85rem;

  .checkbox-container {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-secondary);
    cursor: pointer;
  }

  .forgot-password {
    color: var(--primary-color);
    &:hover {
      text-decoration: underline;
    }
  }
}

.error-banner {
  background-color: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  color: #ef4444;
  padding: 12px;
  border-radius: var(--radius-md);
  margin-bottom: 24px;
  font-size: 0.9rem;
  text-align: center;
}

.btn-login {
  width: 100%;
  padding: 14px;
  background-color: var(--primary-color);
  color: white;
  border-radius: var(--radius-md);
  font-size: 1rem;
  font-weight: 600;
  display: flex;
  justify-content: center;
  align-items: center;

  &:hover:not(:disabled) {
    background-color: var(--primary-dark);
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
}

.login-footer {
  margin-top: 30px;
  text-align: center;
  font-size: 0.9rem;
  color: var(--text-secondary);

  .link-register {
    color: var(--primary-color);
    font-weight: 600;
    cursor: pointer;
    &:hover {
      text-decoration: underline;
    }
  }
}

.login-decoration {
  flex: 1.2;
  background: linear-gradient(135deg, var(--primary-dark) 0%, #7c2d12 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    display: none;
  }

  &::before {
    content: '';
    position: absolute;
    width: 150%;
    height: 150%;
    background: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==');
    opacity: 0.3;
  }

  .decoration-content {
    position: relative;
    z-index: 1;
    text-align: center;
    color: white;

    h2 {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 20px;
      line-height: 1.2;
    }

    p {
      font-size: 1.1rem;
      opacity: 0.9;
    }
  }
}

.loader {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #fff;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
