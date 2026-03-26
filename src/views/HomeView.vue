<template>
  <div class="home-view">
    <!-- Intro -->
    <section class="intro-section">
      <h1 class="intro-title">지금 냉장고 안을<br />한눈에 확인해요</h1>
      <p class="intro-desc">유통기한이 임박한 재료를 먼저 알려드려요.</p>
    </section>

    <!-- Summary Cards -->
    <section class="summary-section">
      <div class="summary-grid">
        <SummaryCard icon="🧺" :value="store.summary.total" label="전체 재료" />
        <SummaryCard icon="🚨" :value="store.summary.urgent" label="긴급 재료" variant="urgent" />
        <SummaryCard icon="💀" :value="store.summary.expired" label="만료된 재료" variant="expired" />
        <SummaryCard
          icon="🍽️"
          :value="store.summary.todayRecommended"
          label="오늘 소비 추천"
          variant="soon"
        />
      </div>
    </section>

    <!-- Priority Items -->
    <section class="priority-section">
      <div class="section-header">
        <h2 class="section-title">🔥 지금 먼저 먹어야 할 재료</h2>
        <span v-if="store.urgentItems.length" class="section-badge">
          {{ store.urgentItems.length }}개
        </span>
      </div>

      <EmptyState
        v-if="!store.urgentItems.length && store.items.length"
        icon="🎉"
        title="임박한 재료가 없어요"
        description="모든 재료가 신선해요! 냉장고 상태가 좋네요."
      />

      <EmptyState
        v-else-if="!store.items.length"
        icon="🛒"
        title="아직 등록된 재료가 없어요"
        description="재료 목록 화면에서 재료를 추가해보세요."
      >
        <RouterLink to="/inventory" class="btn-goto">재료 추가하러 가기 →</RouterLink>
      </EmptyState>

      <div v-else class="priority-grid">
        <IngredientCard
          v-for="item in store.urgentItems.slice(0, 6)"
          :key="item.id"
          :item="item"
          @toggle="store.toggleConsumed"
          @edit="openEdit"
          @delete="store.removeItem"
        />
      </div>
    </section>

    <!-- CTA -->
    <div v-if="store.items.length" class="cta-section">
      <RouterLink to="/inventory" class="btn-cta">전체 목록 보기 →</RouterLink>
    </div>

    <!-- Edit Modal -->
    <IngredientFormModal
      :is-open="!!editingItem"
      :editing-item="editingItem"
      @close="editingItem = null"
      @submit="handleEditSubmit"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useIngredientStore } from '../stores/ingredientStore.js'
import SummaryCard from '../components/SummaryCard.vue'
import IngredientCard from '../components/IngredientCard.vue'
import EmptyState from '../components/EmptyState.vue'
import IngredientFormModal from '../components/IngredientFormModal.vue'

const store = useIngredientStore()
const editingItem = ref(null)

function openEdit(item) {
  editingItem.value = { ...item }
}

function handleEditSubmit(form) {
  store.updateItem(editingItem.value.id, form)
  editingItem.value = null
}
</script>

<style scoped>
.home-view {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

/* Intro */
.intro-section {
  padding-top: 4px;
}

.intro-title {
  font-size: 28px;
  font-weight: 800;
  line-height: 1.3;
  color: var(--color-text-primary);
  margin-bottom: 8px;
}

.intro-desc {
  font-size: 15px;
  color: var(--color-text-secondary);
}

@media (min-width: 768px) {
  .intro-title {
    font-size: 36px;
  }
}

/* Summary */
.summary-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

@media (min-width: 768px) {
  .summary-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
}

/* Priority */
.section-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.section-title {
  font-size: 18px;
  font-weight: 700;
}

.section-badge {
  padding: 3px 10px;
  background: var(--color-urgent-bg);
  color: var(--color-urgent);
  border-radius: var(--radius-full);
  font-size: 13px;
  font-weight: 600;
}

.priority-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

@media (min-width: 640px) {
  .priority-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .priority-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* CTA */
.cta-section {
  display: flex;
  justify-content: center;
}

.btn-cta {
  display: inline-flex;
  align-items: center;
  padding: 14px 32px;
  background: var(--color-text-primary);
  color: white;
  border-radius: var(--radius-full);
  text-decoration: none;
  font-size: 15px;
  font-weight: 600;
  transition: all 0.15s;
}

.btn-cta:hover {
  background: #2d2a27;
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.btn-goto {
  display: inline-flex;
  align-items: center;
  margin-top: 16px;
  padding: 12px 28px;
  background: var(--color-text-primary);
  color: white;
  border-radius: var(--radius-full);
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.15s;
}

.btn-goto:hover {
  background: #2d2a27;
}
</style>
