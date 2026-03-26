<template>
  <div class="summary-card" :class="variant">
    <div class="card-icon">{{ icon }}</div>
    <div class="card-body">
      <div class="card-value">{{ value }}</div>
      <div class="card-label">{{ label }}</div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  icon: String,
  value: [Number, String],
  label: String,
  variant: {
    type: String,
    default: 'default',
  },
})
</script>

<style scoped>
.summary-card {
  background: white;
  border-radius: var(--radius-lg);
  padding: 18px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--color-border);
}

.card-icon {
  font-size: 28px;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  background: var(--bg-page);
  flex-shrink: 0;
}

.card-value {
  font-size: 26px;
  font-weight: 800;
  line-height: 1;
  color: var(--color-text-primary);
}

.card-label {
  font-size: 12px;
  color: var(--color-text-secondary);
  margin-top: 4px;
  font-weight: 500;
}

.summary-card.urgent .card-value {
  color: var(--color-urgent);
}

.summary-card.expired .card-value {
  color: var(--color-expired);
}

.summary-card.soon .card-value {
  color: var(--color-soon);
}

.summary-card.fresh .card-value {
  color: var(--color-fresh);
}
</style>
