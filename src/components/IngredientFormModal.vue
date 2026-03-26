<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="modal-overlay" @click.self="$emit('close')">
        <div class="modal-box">
          <div class="modal-header">
            <h2 class="modal-title">{{ editingItem ? '재료 수정' : '재료 등록' }}</h2>
            <button class="modal-close" @click="$emit('close')">✕</button>
          </div>

          <form class="modal-form" @submit.prevent="handleSubmit">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">이름 <span class="required">*</span></label>
                <input
                  v-model="form.name"
                  type="text"
                  class="form-input"
                  placeholder="예: 우유"
                  required
                />
              </div>
              <div class="form-group">
                <label class="form-label">수량</label>
                <input
                  v-model.number="form.quantity"
                  type="number"
                  class="form-input"
                  min="1"
                  placeholder="1"
                />
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">카테고리 <span class="required">*</span></label>
                <select v-model="form.category" class="form-select" required>
                  <option value="" disabled>선택하세요</option>
                  <option v-for="cat in CATEGORIES" :key="cat" :value="cat">{{ cat }}</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">보관 방법</label>
                <select v-model="form.storageType" class="form-select">
                  <option value="냉장">냉장</option>
                  <option value="냉동">냉동</option>
                  <option value="실온">실온</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">유통기한 <span class="required">*</span></label>
              <input v-model="form.expireDate" type="date" class="form-input" required />
            </div>

            <div class="form-group">
              <label class="form-label">메모</label>
              <textarea
                v-model="form.memo"
                class="form-textarea"
                placeholder="선택 사항 (예: 아침용)"
                rows="2"
              />
            </div>

            <div class="modal-actions">
              <button type="button" class="btn-cancel" @click="$emit('close')">취소</button>
              <button type="submit" class="btn-submit">
                {{ editingItem ? '수정하기' : '등록하기' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { reactive, watch } from 'vue'

const CATEGORIES = [
  '유제품',
  '채소',
  '과일',
  '육류',
  '해산물',
  '곡류',
  '음료',
  '양념',
  '가공식품',
  '기타',
]

const props = defineProps({
  isOpen: Boolean,
  editingItem: { type: Object, default: null },
})

const defaultForm = () => ({
  name: '',
  category: '',
  quantity: 1,
  storageType: '냉장',
  expireDate: '',
  memo: '',
})

const form = reactive(defaultForm())

watch(
  () => props.isOpen,
  (open) => {
    if (open) {
      if (props.editingItem) {
        Object.assign(form, props.editingItem)
      } else {
        Object.assign(form, defaultForm())
      }
    }
  },
)

const emit = defineEmits(['close', 'submit'])

function handleSubmit() {
  emit('submit', { ...form })
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 200;
}

@media (min-width: 600px) {
  .modal-overlay {
    align-items: center;
    padding: 24px;
  }
}

.modal-box {
  background: white;
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  width: 100%;
  max-height: 92vh;
  overflow-y: auto;
  padding: 24px 20px 32px;
}

@media (min-width: 600px) {
  .modal-box {
    border-radius: var(--radius-xl);
    max-width: 480px;
    max-height: 90vh;
    padding: 28px;
  }
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.modal-title {
  font-size: 18px;
  font-weight: 700;
}

.modal-close {
  width: 32px;
  height: 32px;
  border: none;
  background: var(--bg-page);
  border-radius: var(--radius-full);
  font-size: 13px;
  color: var(--color-text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-close:hover {
  background: var(--color-border);
}

.modal-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text-secondary);
}

.required {
  color: var(--color-urgent);
}

.form-input,
.form-select,
.form-textarea {
  padding: 11px 13px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: 14px;
  color: var(--color-text-primary);
  background: white;
  outline: none;
  transition: border-color 0.15s;
  width: 100%;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  border-color: var(--color-accent);
}

.form-textarea {
  resize: vertical;
  min-height: 68px;
  line-height: 1.5;
}

.modal-actions {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 10px;
  margin-top: 4px;
}

.btn-cancel {
  padding: 13px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  background: white;
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-secondary);
  transition: all 0.15s;
}

.btn-cancel:hover {
  background: var(--bg-page);
}

.btn-submit {
  padding: 13px;
  border: none;
  border-radius: var(--radius-md);
  background: var(--color-text-primary);
  font-size: 15px;
  font-weight: 600;
  color: white;
  transition: all 0.15s;
}

.btn-submit:hover {
  background: #2d2a27;
}

/* Modal transition */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-active .modal-box,
.modal-leave-active .modal-box {
  transition: transform 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-box,
.modal-leave-to .modal-box {
  transform: translateY(20px);
}
</style>
