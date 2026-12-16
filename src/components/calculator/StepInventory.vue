<template>
  <div class="calc-step">
    <header class="calc-step-head">
      <h2 class="calc-step-title">What are you taking with you?</h2>
      <p class="calc-step-sub">For the most accurate estimate and best-value quote, add the items you’re moving in each room. The more detail you provide, the more precisely we can estimate the volume and time needed.</p>
    </header>

    <div class="calc-preset-grid">
      <button v-for="preset in presets" :key="preset.id" type="button" class="calc-preset"
        :class="{ selected: modelValue.preset === preset.id }" @click="$emit('select-preset', preset.id)">
        <span class="calc-preset-icon">
          <CalcIcon :name="preset.icon" :size="24" />
        </span>
        <span class="calc-preset-label">{{ preset.label_en }}</span>
        <span class="calc-preset-meta">~{{ preset.estimated_volume_m3 }} m³ ({{ m3ToCuFt(preset.estimated_volume_m3) }} cu ft)</span>
      </button>
    </div>

    <div class="calc-inventory-head">
      <span class="calc-inventory-title">Detailed inventory</span>
      <span class="calc-inventory-volume">{{ volume }} m³ ({{ m3ToCuFt(volume) }} cu ft) selected</span>
    </div>
    <p v-if="!hasItems && !modelValue.preset" class="calc-inventory-hint">
      <CalcIcon name="chevron-down" :size="14" />
      Open a room below and add what you're moving
    </p>

    <div class="calc-acc">
      <section v-for="cat in categories" :key="cat.category_id" class="calc-acc-item">
        <button type="button" class="calc-acc-trigger" @click="toggle(cat.category_id)">
          <span class="calc-acc-icon">
            <CalcIcon :name="cat.icon" :size="20" />
          </span>
          <span class="calc-acc-title">{{ cat.title_en }}</span>
          <span v-if="countInCategory(cat) > 0" class="calc-acc-count">{{ countInCategory(cat) }}</span>
          <span class="calc-acc-chevron" :class="{ open: openCategory === cat.category_id }">
            <CalcIcon name="chevron-down" :size="18" />
          </span>
        </button>

        <div v-show="openCategory === cat.category_id" class="calc-acc-body">
          <div v-for="item in cat.items" :key="item.id" class="calc-item-row">
            <span class="calc-item-icon">
              <CalcIcon :name="item.icon" :size="20" />
            </span>
            <span class="calc-item-info">
              <span class="calc-item-name">{{ item.name_en }}</span>
              <span class="calc-item-meta">{{ item.volume_m3 }} m³ ({{ m3ToCuFt(item.volume_m3) }} cu ft)</span>
            </span>
            <span class="calc-qty">
              <button type="button" class="calc-qty-btn" :disabled="!(modelValue.items[item.id] > 0)"
                @click="increment(item.id, -1)">
                <CalcIcon name="minus" :size="14" />
              </button>
              <span class="calc-qty-value">{{ modelValue.items[item.id] || 0 }}</span>
              <button type="button" class="calc-qty-btn" @click="increment(item.id, 1)">
                <CalcIcon name="plus" :size="14" />
              </button>
            </span>
          </div>
        </div>
      </section>
    </div>

    <button v-if="hasItems" type="button" class="calc-clear" @click="$emit('clear-items')">
      Clear inventory
    </button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CalcIcon from './QIcon.vue'
import { inventoryConfig, itemById, m3ToCuFt } from '../../utils/quoteCalculator.js'

const props = defineProps({
  modelValue: { type: Object, required: true }
})
const emit = defineEmits(['update', 'select-preset', 'clear-items'])

const presets = inventoryConfig.quick_presets
const categories = inventoryConfig.categories

// Every category starts collapsed: the customer opens only what they need.
const openCategory = ref(null)

const toggle = (id) => {
  openCategory.value = openCategory.value === id ? null : id
}

const volume = computed(() =>
  Math.round(
    Object.entries(props.modelValue.items || {}).reduce(
      (sum, [id, qty]) => sum + (itemById[id]?.volume_m3 || 0) * (qty || 0),
      0
    ) * 10
  ) / 10
)

const countInCategory = (cat) =>
  cat.items.reduce((sum, item) => sum + (props.modelValue.items[item.id] || 0), 0)

const hasItems = computed(() => Object.values(props.modelValue.items || {}).some((q) => q > 0))

const increment = (id, delta) => {
  const current = props.modelValue.items[id] || 0
  emit('update', id, Math.max(0, current + delta))
}
</script>

<style scoped>
.calc-step {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.calc-step-head {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.calc-step-title {
  font-size: clamp(22px, 2.4vw, 30px);
  font-weight: 800;
  line-height: 1.15;
  color: #0b2d4b;
  margin: 0;
}

.calc-step-sub {
  font-size: 15px;
  line-height: 1.5;
  color: #17324a;
  opacity: 0.78;
  margin: 0;
}

.calc-preset-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.calc-preset {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  text-align: left;
  padding: 14px;
  border-radius: 16px;
  border: 1.5px solid rgba(18, 63, 104, 0.16);
  background: #ffffff;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.15s ease;
}

.calc-preset:hover {
  border-color: rgba(18, 63, 104, 0.4);
  transform: translateY(-1px);
}

.calc-preset.selected {
  border-color: #123f68;
  background: #fdf6df;
  box-shadow: 0 8px 22px rgba(18, 63, 104, 0.12);
}

.calc-preset-icon {
  width: 38px;
  height: 38px;
  border-radius: 11px;
  background: #fff5c9;
  color: #123f68;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.calc-preset.selected .calc-preset-icon {
  background: #123f68;
  color: #f6c944;
}

.calc-preset-label {
  font-size: 13.5px;
  font-weight: 800;
  line-height: 1.25;
  color: #0b2d4b;
}

.calc-preset-meta {
  font-size: 11.5px;
  color: #17324a;
  opacity: 0.65;
}

.calc-inventory-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-top: 4px;
}

.calc-inventory-title {
  font-size: 15px;
  font-weight: 800;
  color: #0b2d4b;
}

.calc-inventory-volume {
  font-size: 13px;
  font-weight: 700;
  color: #123f68;
  background: #fff5c9;
  border-radius: 999px;
  padding: 3px 12px;
}

.calc-inventory-hint {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: -8px 0 0;
  font-size: 13px;
  font-weight: 500;
  color: #17324a;
  opacity: 0.65;
}

.calc-acc {
  border: 1.5px solid rgba(18, 63, 104, 0.16);
  border-radius: 16px;
  overflow: hidden;
  background: #ffffff;
}

.calc-acc-item+.calc-acc-item {
  border-top: 1px solid rgba(18, 63, 104, 0.1);
}

.calc-acc-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 16px;
  background: none;
  border: none;
  font-family: inherit;
  cursor: pointer;
  text-align: left;
}

.calc-acc-trigger:hover {
  background: #fdfbf5;
}

.calc-acc-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: #e6eaf0;
  color: #123f68;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.calc-acc-title {
  flex: 1;
  font-size: 15px;
  font-weight: 800;
  color: #0b2d4b;
}

.calc-acc-count {
  min-width: 26px;
  height: 24px;
  padding: 0 8px;
  border-radius: 999px;
  background: #123f68;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.calc-acc-count:empty {
  display: none;
}

.calc-acc-body {
  padding: 4px 16px 12px;
}

.calc-acc-chevron {
  color: #123f68;
  display: inline-flex;
  transition: transform 0.2s ease;
}

.calc-acc-chevron.open {
  transform: rotate(180deg);
}

.calc-item-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 9px 0;
  border-bottom: 1px dashed rgba(18, 63, 104, 0.12);
}

.calc-item-row:last-child {
  border-bottom: none;
}

.calc-item-icon {
  color: #123f68;
  opacity: 0.7;
  display: inline-flex;
}

.calc-item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.calc-item-name {
  font-size: 14px;
  font-weight: 600;
  color: #0b2d4b;
  line-height: 1.3;
}

.calc-item-meta {
  font-size: 11.5px;
  color: #17324a;
  opacity: 0.55;
}

.calc-qty {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.calc-qty-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1.5px solid rgba(18, 63, 104, 0.25);
  background: #ffffff;
  color: #123f68;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.12s ease;
}

.calc-qty-btn:hover:not(:disabled) {
  background: #fff5c9;
  border-color: #123f68;
}

.calc-qty-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.calc-qty-value {
  min-width: 22px;
  text-align: center;
  font-size: 14px;
  font-weight: 800;
  color: #0b2d4b;
}

.calc-clear {
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  color: #b03a22;
  text-decoration: underline;
  cursor: pointer;
}

@media (max-width: 900px) {
  .calc-preset-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 480px) {
  .calc-preset-grid {
    grid-template-columns: 1fr;
  }
}
</style>
