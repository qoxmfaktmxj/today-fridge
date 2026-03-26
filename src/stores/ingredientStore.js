import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { loadFromStorage, saveToStorage } from '../utils/storage.js'
import { getStatus } from '../utils/date.js'

export const useIngredientStore = defineStore('ingredient', () => {
  const items = ref(loadFromStorage())

  function persist() {
    saveToStorage(items.value)
  }

  function addItem(item) {
    items.value.push({
      id: Date.now(),
      createdAt: new Date().toISOString(),
      isConsumed: false,
      ...item,
    })
    persist()
  }

  function updateItem(id, updates) {
    const idx = items.value.findIndex((i) => i.id === id)
    if (idx !== -1) {
      items.value[idx] = { ...items.value[idx], ...updates }
      persist()
    }
  }

  function removeItem(id) {
    items.value = items.value.filter((i) => i.id !== id)
    persist()
  }

  function toggleConsumed(id) {
    const item = items.value.find((i) => i.id === id)
    if (item) {
      item.isConsumed = !item.isConsumed
      persist()
    }
  }

  const urgentItems = computed(() =>
    items.value
      .filter((i) => {
        const s = getStatus(i.expireDate, i.isConsumed)
        return s === 'urgent' || s === 'soon'
      })
      .sort((a, b) => new Date(a.expireDate) - new Date(b.expireDate)),
  )

  const summary = computed(() => {
    const active = items.value.filter((i) => !i.isConsumed)
    return {
      total: items.value.length,
      urgent: active.filter((i) => getStatus(i.expireDate, false) === 'urgent').length,
      expired: active.filter((i) => getStatus(i.expireDate, false) === 'expired').length,
      todayRecommended: active.filter((i) => getStatus(i.expireDate, false) === 'urgent').length,
    }
  })

  return { items, addItem, updateItem, removeItem, toggleConsumed, urgentItems, summary }
})
