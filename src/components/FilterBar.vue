<template>
  <div class="filter-bar">
    <div class="search-wrap">
      <span class="search-icon">🔍</span>
      <input
        type="text"
        :value="modelValue.search"
        @input="update('search', $event.target.value)"
        placeholder="재료 이름 검색..."
        class="search-input"
      />
    </div>
    <div class="filter-controls">
      <select
        :value="modelValue.category"
        @change="update('category', $event.target.value)"
        class="filter-select"
      >
        <option value="">모든 카테고리</option>
        <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
      </select>
      <select
        :value="modelValue.storageType"
        @change="update('storageType', $event.target.value)"
        class="filter-select"
      >
        <option value="">모든 보관</option>
        <option value="냉장">냉장</option>
        <option value="냉동">냉동</option>
        <option value="실온">실온</option>
      </select>
      <select
        :value="modelValue.sort"
        @change="update('sort', $event.target.value)"
        class="filter-select"
      >
        <option value="expire-asc">유통기한 임박순</option>
        <option value="expire-desc">유통기한 느린순</option>
        <option value="name-asc">이름순</option>
        <option value="created-desc">최근 등록순</option>
      </select>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: Object,
    required: true,
  },
  categories: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['update:modelValue'])

function update(key, value) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}
</script>

<style scoped>
.filter-bar {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.search-wrap {
  position: relative;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 15px;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 12px 16px 12px 42px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: 14px;
  background: white;
  color: var(--color-text-primary);
  outline: none;
  transition: border-color 0.15s;
}

.search-input:focus {
  border-color: var(--color-accent);
}

.search-input::placeholder {
  color: var(--color-text-muted);
}

.filter-controls {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-select {
  padding: 10px 12px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: 13px;
  background: white;
  color: var(--color-text-primary);
  outline: none;
  cursor: pointer;
  transition: border-color 0.15s;
  flex: 1;
  min-width: 120px;
}

.filter-select:focus {
  border-color: var(--color-accent);
}
</style>
