<template>
  <div class="ingredient-card" :class="[status, { consumed: item.isConsumed }]">
    <div class="card-header">
      <div class="card-title-row">
        <span class="item-name">{{ item.name }}</span>
        <StatusBadge :status="status" />
      </div>
      <div class="card-meta">
        <span class="meta-tag">{{ item.category }}</span>
        <span class="meta-tag">{{ item.storageType }}</span>
        <span class="meta-tag">{{ item.quantity }}개</span>
      </div>
    </div>

    <div class="card-expire">
      <span class="expire-icon">📅</span>
      <span class="expire-date">{{ formatDate(item.expireDate) }}</span>
      <span class="days-left" :class="status">{{ daysLeftText }}</span>
    </div>

    <p v-if="item.memo" class="card-memo">{{ item.memo }}</p>

    <div class="card-actions">
      <button
        class="btn-action consume"
        :class="{ active: item.isConsumed }"
        @click="$emit('toggle', item.id)"
      >
        {{ item.isConsumed ? '↩ 취소' : '✓ 소비' }}
      </button>
      <button class="btn-action edit" @click="$emit('edit', item)">✎ 수정</button>
      <button class="btn-action delete" @click="$emit('delete', item.id)">✕ 삭제</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import StatusBadge from './StatusBadge.vue'
import { getStatus, getDaysLeft, formatDate } from '../utils/date.js'

const props = defineProps({
  item: { type: Object, required: true },
})

defineEmits(['toggle', 'edit', 'delete'])

const status = computed(() => getStatus(props.item.expireDate, props.item.isConsumed))

const daysLeftText = computed(() => {
  if (props.item.isConsumed) return '소비 완료'
  const days = getDaysLeft(props.item.expireDate)
  if (days < 0) return `${Math.abs(days)}일 초과`
  if (days === 0) return '오늘 만료'
  if (days === 1) return '내일 만료'
  return `${days}일 남음`
})
</script>

<style scoped>
.ingredient-card {
  background: white;
  border-radius: var(--radius-lg);
  padding: 16px;
  box-shadow: var(--shadow-sm);
  border: 1.5px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition:
    box-shadow 0.15s,
    transform 0.15s;
}

.ingredient-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.ingredient-card.urgent {
  border-color: #fca5a5;
}

.ingredient-card.soon {
  border-color: #fed7aa;
}

.ingredient-card.expired {
  border-color: #e5e7eb;
}

.ingredient-card.consumed {
  opacity: 0.6;
}

.card-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.item-name {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text-primary);
}

.consumed .item-name {
  text-decoration: line-through;
  color: var(--color-text-muted);
}

.card-meta {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
  margin-top: 4px;
}

.meta-tag {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: var(--radius-full);
  background: var(--bg-page);
  color: var(--color-text-secondary);
  font-weight: 500;
}

.card-expire {
  display: flex;
  align-items: center;
  gap: 6px;
}

.expire-icon {
  font-size: 13px;
}

.expire-date {
  font-size: 13px;
  color: var(--color-text-secondary);
}

.days-left {
  font-size: 12px;
  font-weight: 700;
  margin-left: auto;
}

.days-left.fresh {
  color: var(--color-fresh);
}
.days-left.soon {
  color: var(--color-soon);
}
.days-left.urgent {
  color: var(--color-urgent);
}
.days-left.expired {
  color: var(--color-expired);
}
.days-left.consumed {
  color: var(--color-consumed);
}

.card-memo {
  font-size: 12px;
  color: var(--color-text-muted);
  padding: 7px 10px;
  background: var(--bg-page);
  border-radius: var(--radius-sm);
  line-height: 1.5;
}

.card-actions {
  display: flex;
  gap: 6px;
}

.btn-action {
  flex: 1;
  padding: 7px 4px;
  border-radius: var(--radius-sm);
  border: 1.5px solid var(--color-border);
  background: white;
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-secondary);
  transition: all 0.15s;
}

.btn-action:hover {
  background: var(--bg-page);
}

.btn-action.consume:hover,
.btn-action.consume.active {
  border-color: var(--color-fresh);
  color: var(--color-fresh);
  background: var(--color-fresh-bg);
}

.btn-action.edit:hover {
  border-color: #3b82f6;
  color: #3b82f6;
  background: #eff6ff;
}

.btn-action.delete:hover {
  border-color: var(--color-urgent);
  color: var(--color-urgent);
  background: var(--color-urgent-bg);
}
</style>
