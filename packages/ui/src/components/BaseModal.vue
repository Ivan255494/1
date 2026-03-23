<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="base-modal__overlay" @click.self="close">
        <div class="base-modal" :style="{ maxWidth }">
          <div class="base-modal__header">
            <h3 class="base-modal__title">{{ title }}</h3>
            <button class="base-modal__close" @click="close">&times;</button>
          </div>
          <div class="base-modal__body">
            <slot />
          </div>
          <div v-if="$slots.footer" class="base-modal__footer">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
defineOptions({
  name: 'BaseModal',
});

defineProps<{
  modelValue: boolean;
  title: string;
  maxWidth?: string;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
}>();

const close = () => {
  emit('update:modelValue', false);
};
</script>

<style scoped>
.base-modal__overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: var(--spacing-md, 16px);
}

.base-modal {
  background: var(--color-white, #ffffff);
  border-radius: var(--border-radius-lg, 12px);
  box-shadow: var(--shadow-xl, 0 20px 25px -5px rgba(0, 0, 0, 0.1));
  width: 100%;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
}

.base-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-lg, 24px);
  border-bottom: 1px solid var(--color-border, #e5e7eb);
}

.base-modal__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-text, #1f2937);
}

.base-modal__close {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--color-text-secondary, #6b7280);
  cursor: pointer;
  padding: 0;
  line-height: 1;
}

.base-modal__close:hover {
  color: var(--color-text, #1f2937);
}

.base-modal__body {
  padding: var(--spacing-lg, 24px);
  overflow-y: auto;
}

.base-modal__footer {
  padding: var(--spacing-lg, 24px);
  border-top: 1px solid var(--color-border, #e5e7eb);
  display: flex;
  gap: var(--spacing-sm, 12px);
  justify-content: flex-end;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .base-modal,
.modal-leave-active .base-modal {
  transition: transform 0.2s ease;
}

.modal-enter-from .base-modal,
.modal-leave-to .base-modal {
  transform: scale(0.95);
}
</style>
