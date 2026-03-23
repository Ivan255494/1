<template>
  <div class="base-input">
    <label v-if="label" :for="inputId" class="base-input__label">
      {{ label }}
      <span v-if="required" class="base-input__required">*</span>
    </label>
    <input
      :id="inputId"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      class="base-input__field"
      :class="{ 'base-input__field--error': error }"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <span v-if="error" class="base-input__error">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

defineOptions({
  name: 'BaseInput',
});

defineProps<{
  modelValue?: string;
  label?: string;
  type?: 'text' | 'email' | 'password' | 'number';
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
}>();

defineEmits<{
  'update:modelValue': [value: string];
}>();

const inputId = computed(() => `input-${Math.random().toString(36).substr(2, 9)}`);
</script>

<style scoped>
.base-input {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs, 4px);
}

.base-input__label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text, #1f2937);
}

.base-input__required {
  color: var(--color-danger, #ef4444);
}

.base-input__field {
  padding: var(--spacing-sm, 12px);
  font-size: 1rem;
  border: 1px solid var(--color-border, #d1d5db);
  border-radius: var(--border-radius-md, 8px);
  background: var(--color-white, #ffffff);
  color: var(--color-text, #1f2937);
  transition: border-color 0.2s ease;
}

.base-input__field:focus {
  outline: none;
  border-color: var(--color-primary, #3b82f6);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.base-input__field--error {
  border-color: var(--color-danger, #ef4444);
}

.base-input__field:disabled {
  background: var(--color-bg-secondary, #f3f4f6);
  cursor: not-allowed;
}

.base-input__error {
  font-size: 0.75rem;
  color: var(--color-danger, #ef4444);
}
</style>
