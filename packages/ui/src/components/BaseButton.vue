<template>
  <button
    :class="[
      'base-button',
      `base-button--${variant}`,
      `base-button--${size}`,
      { 'base-button--disabled': disabled, 'base-button--loading': loading },
    ]"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="base-button__loader" />
    <slot />
  </button>
</template>

<script setup lang="ts">
defineOptions({
  name: 'BaseButton',
});

defineProps<{
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
}>();

defineEmits<{
  click: [event: globalThis.MouseEvent];
}>();
</script>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs, 8px);
  font-family: inherit;
  font-weight: 500;
  border: none;
  border-radius: var(--border-radius-md, 8px);
  cursor: pointer;
  transition: all 0.2s ease;
}

.base-button--sm {
  padding: var(--spacing-xs, 8px) var(--spacing-sm, 12px);
  font-size: 0.875rem;
}

.base-button--md {
  padding: var(--spacing-sm, 12px) var(--spacing-md, 16px);
  font-size: 1rem;
}

.base-button--lg {
  padding: var(--spacing-md, 16px) var(--spacing-lg, 24px);
  font-size: 1.125rem;
}

.base-button--primary {
  background: var(--color-primary, #3b82f6);
  color: var(--color-white, #ffffff);
}

.base-button--primary:hover:not(:disabled) {
  background: var(--color-primary-dark, #2563eb);
}

.base-button--secondary {
  background: var(--color-secondary, #6b7280);
  color: var(--color-white, #ffffff);
}

.base-button--secondary:hover:not(:disabled) {
  background: var(--color-secondary-dark, #4b5563);
}

.base-button--danger {
  background: var(--color-danger, #ef4444);
  color: var(--color-white, #ffffff);
}

.base-button--danger:hover:not(:disabled) {
  background: var(--color-danger-dark, #dc2626);
}

.base-button--ghost {
  background: transparent;
  color: var(--color-primary, #3b82f6);
  border: 1px solid var(--color-primary, #3b82f6);
}

.base-button--ghost:hover:not(:disabled) {
  background: var(--color-primary, #3b82f6);
  color: var(--color-white, #ffffff);
}

.base-button--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.base-button--loading {
  position: relative;
  color: transparent;
}

.base-button__loader {
  position: absolute;
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 0.75s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
