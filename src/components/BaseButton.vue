<script setup lang="ts">
interface ButtonProps {
  variant?: 'primary' | 'secondary';
  icon?: string;
}

withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
});
</script>

<template>
  <button :class="['btn', `btn-${variant}`]">
    <img v-if="icon" :src="icon" alt="" class="btn-icon" />
    <slot />
  </button>
</template>

<style scoped lang="scss">
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px 32px;
  border-radius: var(--radius-md);
  font-weight: 700;
  font-size: 18px;
  line-height: 1.5;
  white-space: nowrap;

  &-primary {
    background-color: var(--primary-color);
    color: #0F0D0B;
    
    &:hover {
      background-color: var(--primary-dark);
      transform: translateY(-1px);
    }
    
    &:active {
      transform: translateY(0);
    }
  }

  &-secondary {
    background-color: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: var(--text-primary);
    
    &:hover {
      background-color: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.2);
    }
  }

  .btn-icon {
    width: 20px;
    height: 20px;
    object-fit: contain;
  }
}
</style>
