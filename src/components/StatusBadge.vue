<template>
  <span class="badge" :class="status">{{ label }}</span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: {
    type: String,
    required: true,
  },
})

const LABELS = {
  fresh: '신선',
  soon: '임박',
  urgent: '긴급',
  expired: '만료',
  consumed: '소비완료',
}

const label = computed(() => LABELS[props.status] || props.status)
</script>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: var(--radius-full);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.badge.fresh {
  background: var(--color-fresh-bg);
  color: var(--color-fresh);
}

.badge.soon {
  background: var(--color-soon-bg);
  color: var(--color-soon);
}

.badge.urgent {
  background: var(--color-urgent-bg);
  color: var(--color-urgent);
}

.badge.expired {
  background: var(--color-expired-bg);
  color: var(--color-expired);
}

.badge.consumed {
  background: var(--color-consumed-bg);
  color: var(--color-consumed);
}
</style>
