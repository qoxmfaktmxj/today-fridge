<template>
  <div class="inventory-view">
    <div class="view-header">
      <h1 class="view-title">재료 목록</h1>
      <button class="btn-add" @click="openAdd">+ 재료 추가</button>
    </div>

    <!-- Filter Bar -->
    <FilterBar v-model="filters" :categories="categoryList" />

    <!-- Status Tabs -->
    <div class="status-tabs">
      <button
        v-for="tab in statusTabs"
        :key="tab.value"
        class="status-tab"
        :class="{ active: filters.status === tab.value }"
        @click="filters.status = tab.value"
      >
        {{ tab.label }}
        <span v-if="tab.count > 0" class="tab-count" :class="tab.statusClass">
          {{ tab.count }}
        </span>
      </button>
    </div>

    <!-- Result info -->
    <div v-if="filteredItems.length > 0" class="result-info">
      {{ filteredItems.length }}개의 재료
    </div>

    <!-- Empty states -->
    <EmptyState
      v-if="filteredItems.length === 0 && store.items.length > 0"
      icon="🔍"
      title="검색 결과가 없어요"
      description="다른 검색어나 필터를 시도해보세요."
    />

    <EmptyState
      v-else-if="store.items.length === 0"
      icon="🛒"
      title="아직 등록된 재료가 없어요"
      description="재료를 추가해서 유통기한을 관리해보세요."
    >
      <button class="btn-add-empty" @click="openAdd">+ 첫 재료 추가하기</button>
    </EmptyState>

    <!-- Grid -->
    <div v-else class="inventory-grid">
      <IngredientCard
        v-for="item in filteredItems"
        :key="item.id"
        :item="item"
        @toggle="store.toggleConsumed"
        @edit="openEdit"
        @delete="confirmDelete"
      />
    </div>

    <!-- Floating Add Button -->
    <button class="fab" @click="openAdd" aria-label="재료 추가">＋</button>

    <!-- Form Modal -->
    <IngredientFormModal
      :is-open="isModalOpen"
      :editing-item="editingItem"
      @close="closeModal"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useIngredientStore } from '../stores/ingredientStore.js'
import FilterBar from '../components/FilterBar.vue'
import IngredientCard from '../components/IngredientCard.vue'
import EmptyState from '../components/EmptyState.vue'
import IngredientFormModal from '../components/IngredientFormModal.vue'
import { getStatus } from '../utils/date.js'

const store = useIngredientStore()

const isModalOpen = ref(false)
const editingItem = ref(null)

const filters = reactive({
  search: '',
  category: '',
  storageType: '',
  sort: 'expire-asc',
  status: 'all',
})

const statusTabs = computed(() => {
  const active = store.items.filter((i) => !i.isConsumed)
  const urgentCount = active.filter((i) => getStatus(i.expireDate, false) === 'urgent').length
  const soonCount = active.filter((i) => getStatus(i.expireDate, false) === 'soon').length
  const expiredCount = active.filter((i) => getStatus(i.expireDate, false) === 'expired').length
  return [
    { value: 'all', label: '전체', count: 0, statusClass: '' },
    { value: 'urgent', label: '긴급', count: urgentCount, statusClass: 'urgent' },
    { value: 'soon', label: '임박', count: soonCount, statusClass: 'soon' },
    { value: 'fresh', label: '신선', count: 0, statusClass: 'fresh' },
    { value: 'expired', label: '만료', count: expiredCount, statusClass: 'expired' },
    { value: 'consumed', label: '소비완료', count: 0, statusClass: '' },
  ]
})

const categoryList = computed(() => {
  const cats = new Set(store.items.map((i) => i.category))
  return [...cats].filter(Boolean).sort()
})

const filteredItems = computed(() => {
  let items = [...store.items]

  if (filters.status !== 'all') {
    if (filters.status === 'consumed') {
      items = items.filter((i) => i.isConsumed)
    } else {
      items = items.filter(
        (i) => !i.isConsumed && getStatus(i.expireDate, false) === filters.status,
      )
    }
  }

  if (filters.search) {
    const q = filters.search.toLowerCase()
    items = items.filter(
      (i) => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q),
    )
  }

  if (filters.category) {
    items = items.filter((i) => i.category === filters.category)
  }

  if (filters.storageType) {
    items = items.filter((i) => i.storageType === filters.storageType)
  }

  items.sort((a, b) => {
    switch (filters.sort) {
      case 'expire-asc':
        return new Date(a.expireDate) - new Date(b.expireDate)
      case 'expire-desc':
        return new Date(b.expireDate) - new Date(a.expireDate)
      case 'name-asc':
        return a.name.localeCompare(b.name, 'ko')
      case 'created-desc':
        return new Date(b.createdAt) - new Date(a.createdAt)
      default:
        return 0
    }
  })

  return items
})

function openAdd() {
  editingItem.value = null
  isModalOpen.value = true
}

function openEdit(item) {
  editingItem.value = { ...item }
  isModalOpen.value = true
}

function closeModal() {
  isModalOpen.value = false
  editingItem.value = null
}

function handleSubmit(form) {
  if (editingItem.value) {
    store.updateItem(editingItem.value.id, form)
  } else {
    store.addItem(form)
  }
  closeModal()
}

function confirmDelete(id) {
  if (confirm('이 재료를 삭제할까요?')) {
    store.removeItem(id)
  }
}
</script>

<style scoped>
.inventory-view {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.view-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.view-title {
  font-size: 24px;
  font-weight: 800;
}

.btn-add {
  padding: 10px 20px;
  background: var(--color-text-primary);
  color: white;
  border: none;
  border-radius: var(--radius-full);
  font-size: 14px;
  font-weight: 600;
  transition: all 0.15s;
  white-space: nowrap;
}

.btn-add:hover {
  background: #2d2a27;
}

/* Status Tabs */
.status-tabs {
  display: flex;
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 2px;
  scrollbar-width: none;
}

.status-tabs::-webkit-scrollbar {
  display: none;
}

.status-tab {
  padding: 8px 14px;
  border-radius: var(--radius-full);
  border: 1.5px solid var(--color-border);
  background: white;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-secondary);
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: all 0.15s;
}

.status-tab:hover {
  border-color: var(--color-text-primary);
  color: var(--color-text-primary);
}

.status-tab.active {
  background: var(--color-text-primary);
  border-color: var(--color-text-primary);
  color: white;
}

.tab-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: var(--radius-full);
  font-size: 11px;
  font-weight: 700;
}

.status-tab.active .tab-count {
  background: rgba(255, 255, 255, 0.25);
  color: white;
}

.tab-count.urgent {
  background: var(--color-urgent-bg);
  color: var(--color-urgent);
}

.tab-count.soon {
  background: var(--color-soon-bg);
  color: var(--color-soon);
}

.tab-count.expired {
  background: var(--color-expired-bg);
  color: var(--color-expired);
}

/* Result info */
.result-info {
  font-size: 13px;
  color: var(--color-text-muted);
  font-weight: 500;
}

/* Grid */
.inventory-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

@media (min-width: 640px) {
  .inventory-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .inventory-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* FAB */
.fab {
  position: fixed;
  bottom: 24px;
  right: 20px;
  width: 56px;
  height: 56px;
  border-radius: var(--radius-full);
  background: var(--color-text-primary);
  color: white;
  border: none;
  font-size: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  z-index: 50;
  transition: all 0.15s;
}

.fab:hover {
  background: #2d2a27;
  transform: scale(1.05);
}

@media (min-width: 1024px) {
  .fab {
    display: none;
  }
}

/* Empty add button */
.btn-add-empty {
  margin-top: 16px;
  padding: 12px 28px;
  background: var(--color-text-primary);
  color: white;
  border: none;
  border-radius: var(--radius-full);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
}

.btn-add-empty:hover {
  background: #2d2a27;
}
</style>
