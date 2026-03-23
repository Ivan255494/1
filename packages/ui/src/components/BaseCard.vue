<template>
  <div class="base-card">
    <div v-if="$slots.header" class="base-card__header">
      <slot name="header" />
    </div>
    <div class="base-card__body">
      <slot />
    </div>
    <div v-if="$slots.footer" class="base-card__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineOptions({
  name: 'BaseCard',
});
</script>

<style scoped>
.base-card {
  background: var(--color-white, #ffffff);
  border-radius: var(--border-radius-md, 8px);
  box-shadow: var(--shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.1));
  overflow: hidden;
}

.base-card__header {
  padding: var(--spacing-md, 16px);
  border-bottom: 1px solid var(--color-border, #e5e7eb);
}

.base-card__body {
  padding: var(--spacing-md, 16px);
}

.base-card__footer {
  padding: var(--spacing-md, 16px);
  border-top: 1px solid var(--color-border, #e5e7eb);
  background: var(--color-bg-secondary, #f9fafb);
}
</style>
