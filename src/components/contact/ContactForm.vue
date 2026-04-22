<script setup lang="ts">
import BaseButton from '../BaseButton.vue';
import { ref } from 'vue';

const formData = ref({
  name: '',
  email: '',
  company: '',
  message: ''
});

const submitForm = () => {
  console.log('Form submitted:', formData.value);
  // Implement form submission logic here
};
</script>

<template>
  <section class="contact-form-section">
    <div class="container">
      <div class="form-wrapper">
        <form @submit.prevent="submitForm" class="contact-form">
          <div class="form-group">
            <label for="name">姓名</label>
            <input type="text" id="name" v-model="formData.name" placeholder="请输入您的姓名" required />
          </div>

          <div class="form-group">
            <label for="email">工作邮箱</label>
            <input type="email" id="email" v-model="formData.email" placeholder="name@company.com" required />
          </div>

          <div class="form-group">
            <label for="company">公司名称</label>
            <input type="text" id="company" v-model="formData.company" placeholder="请输入公司名称" />
          </div>

          <div class="form-group full-width">
            <label for="message">需求描述</label>
            <textarea id="message" v-model="formData.message" rows="4" placeholder="请简要描述您的业务需求..."></textarea>
          </div>

          <div class="form-actions">
            <BaseButton variant="primary" type="submit">发送消息</BaseButton>
          </div>
        </form>

        <div class="contact-info">
          <div class="info-item">
            <h3>销售咨询</h3>
            <p>sales@petpal.com</p>
            <p>+86 400-123-4567</p>
          </div>
          <div class="info-item">
            <h3>客户支持</h3>
            <p>support@petpal.com</p>
            <p>7x24小时在线支持</p>
          </div>
          <div class="info-item">
            <h3>总部地址</h3>
            <p>北京市朝阳区科技园路88号</p>
            <p>PetPal 大厦 12层</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.contact-form-section {
  padding: 80px 0;
  background-color: var(--bg-color);
}

.form-wrapper {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 64px;
  background: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 48px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 48px;
    padding: 32px;
  }
}

.contact-form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;

  &.full-width {
    grid-column: 1 / -1;
  }

  label {
    font-size: 14px;
    font-weight: 600;
    color: var(--text-primary);
  }

  input, textarea {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 8px;
    padding: 12px 16px;
    color: var(--text-primary);
    font-family: inherit;
    font-size: 16px;
    transition: border-color 0.2s;

    &:focus {
      outline: none;
      border-color: var(--primary-color);
    }

    &::placeholder {
      color: rgba(255, 255, 255, 0.3);
    }
  }
}

.form-actions {
  grid-column: 1 / -1;
  margin-top: 16px;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding-left: 32px;
  border-left: 1px solid rgba(255, 255, 255, 0.1);

  @media (max-width: 960px) {
    padding-left: 0;
    border-left: none;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    padding-top: 32px;
    flex-direction: row;
    justify-content: space-between;
    flex-wrap: wrap;
  }
}

.info-item {
  h3 {
    font-size: 18px;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    color: var(--text-secondary);
    line-height: 1.6;
  }
}
</style>
