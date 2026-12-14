<template>
  <div class="calc-step">
    <header class="calc-step-head">
      <h2 class="calc-step-title">Where are we moving from and to?</h2>
      <p class="calc-step-sub">Access matters as much as distance — tell us about floors, lifts and parking.</p>
    </header>

    <div class="calc-route-grid">
      <fieldset v-for="side in sides" :key="side.key" class="calc-route-card"
        :class="{ 'has-error': errors[side.key] }">
        <legend class="calc-route-legend">
          <span class="calc-route-pin">
            <CalcIcon name="pin" :size="16" />
          </span>
          {{ side.title }}
        </legend>

        <label class="calc-field">
          <span class="calc-label">Postcode / City</span>
          <span class="calc-input-wrap">
            <CalcIcon name="pin" :size="18" class="calc-input-icon" />
            <input :value="modelValue[side.key]" type="text" class="calc-input" :placeholder="side.placeholder"
              autocomplete="postal-code" @input="update(side.key, $event.target.value)">
          </span>
          <span v-if="errors[side.key]" class="calc-error">{{ errors[side.key] }}</span>
        </label>

        <div class="calc-field">
          <span class="calc-label">Floor level</span>
          <div class="calc-chips">
            <button v-for="floor in flooringOptions" :key="floor.value" type="button" class="calc-chip"
              :class="{ active: modelValue[side.key + 'Floor'] === floor.value }"
              @click="update(side.key + 'Floor', floor.value)">{{ floor.label }}</button>
          </div>
        </div>

        <div class="calc-row">
          <div class="calc-field">
            <span class="calc-label">Lift available</span>
            <div class="calc-toggle" :class="{ disabled: modelValue[side.key + 'Floor'] === 'ground' }">
              <button type="button" class="calc-toggle-btn" :class="{ active: !modelValue[side.key + 'Lift'] }"
                :disabled="modelValue[side.key + 'Floor'] === 'ground'"
                @click="update(side.key + 'Lift', false)">No</button>
              <button type="button" class="calc-toggle-btn" :class="{ active: modelValue[side.key + 'Lift'] }"
                :disabled="modelValue[side.key + 'Floor'] === 'ground'"
                @click="update(side.key + 'Lift', true)">Yes</button>
            </div>
          </div>

          <label class="calc-field">
            <span class="calc-label">Distance to parking</span>
            <select :value="modelValue[side.key + 'Parking']" class="calc-input calc-select"
              @change="update(side.key + 'Parking', $event.target.value)">
              <option v-for="p in parkingOptions" :key="p.value" :value="p.value">
                {{ p.label }} ({{ p.note }})
              </option>
            </select>
          </label>
        </div>
      </fieldset>
    </div>

    <div class="calc-extras-route">
      <div class="calc-field">
        <span class="calc-label">Extra stops</span>
        <div class="calc-stepper-row">
          <button type="button" class="calc-step-btn"
            @click="update('extraStops', Math.max(0, modelValue.extraStops - 1))">
            <CalcIcon name="minus" :size="16" />
          </button>
          <span class="calc-stepper-value">{{ modelValue.extraStops }}</span>
          <button type="button" class="calc-step-btn" @click="update('extraStops', modelValue.extraStops + 1)">
            <CalcIcon name="plus" :size="16" />
          </button>
          <span class="calc-hint">e.g. a Self-Storage collection</span>
        </div>
      </div>

      <label class="calc-check" :class="{ disabled: !isLongDistance }">
        <input type="checkbox" :checked="modelValue.euDestination" :disabled="!isLongDistance"
          @change="update('euDestination', $event.target.checked)">
        <span class="calc-check-box">
          <CalcIcon name="check" :size="14" />
        </span>
        <span class="calc-check-label">EU Destination</span>
      </label>
    </div>
  </div>
</template>

<script setup>
import CalcIcon from './QIcon.vue'
import { computed } from 'vue'
import { flooringOptions, parkingOptions } from '../../utils/quoteCalculator.js'

const props = defineProps({
  modelValue: { type: Object, required: true },
  errors: { type: Object, default: () => ({}) },
  service: { type: String, default: 'house' }
})
const emit = defineEmits(['update'])

const sides = [
  { key: 'from', title: 'Moving From', placeholder: 'e.g. N16 7BL' },
  { key: 'to', title: 'Moving To', placeholder: 'e.g. M1 2AB' }
]

const isLongDistance = computed(() => props.service === 'long_distance')

const update = (field, value) => emit('update', field, value)
</script>

<style scoped>
.calc-step {
  display: flex;
  flex-direction: column;
  gap: 20px;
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

.calc-route-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.calc-route-card {
  border: 1.5px solid rgba(18, 63, 104, 0.16);
  border-radius: 18px;
  padding: 18px;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
}

.calc-route-card.has-error {
  border-color: #c0492f;
}

.calc-route-legend {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #123f68;
  padding: 0 8px;
}

.calc-route-pin {
  display: inline-flex;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #fff5c9;
  align-items: center;
  justify-content: center;
}

.calc-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.calc-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #17324a;
  opacity: 0.66;
}

.calc-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.calc-input-icon {
  position: absolute;
  left: 12px;
  color: #123f68;
  opacity: 0.55;
  pointer-events: none;
}

.calc-input {
  width: 100%;
  height: 46px;
  border-radius: 12px;
  border: 1.5px solid rgba(18, 63, 104, 0.18);
  background: #f8f6f0;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  color: #0b2d4b;
  padding: 0 12px;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.calc-input-wrap .calc-input {
  padding-left: 38px;
}

.calc-input:focus {
  outline: none;
  border-color: #123f68;
  background: #ffffff;
}

.calc-select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='%23123f68'%3E%3Cpath d='M12 14.4 6.4 8.8 7.8 7.4l4.2 4.2 4.2-4.2 1.4 1.4Z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 36px;
  cursor: pointer;
}

.calc-error {
  font-size: 12.5px;
  color: #b03a22;
  font-weight: 600;
}

.calc-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.calc-chip {
  border-radius: 999px;
  border: 1.5px solid rgba(18, 63, 104, 0.18);
  background: #f8f6f0;
  color: #17324a;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 600;
  padding: 7px 12px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.calc-chip:hover {
  border-color: #123f68;
}

.calc-chip.active {
  background: #123f68;
  border-color: #123f68;
  color: #ffffff;
}

.calc-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.calc-toggle {
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #f8f6f0;
  border: 1.5px solid rgba(18, 63, 104, 0.18);
  border-radius: 12px;
  padding: 3px;
  height: 46px;
}

.calc-toggle.disabled {
  opacity: 0.5;
}

.calc-toggle-btn {
  border: none;
  background: transparent;
  border-radius: 9px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  color: #17324a;
  cursor: pointer;
}

.calc-toggle-btn.active {
  background: #123f68;
  color: #ffffff;
}

.calc-toggle-btn:disabled {
  cursor: not-allowed;
}

.calc-extras-route {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.calc-stepper-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.calc-step-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1.5px solid rgba(18, 63, 104, 0.25);
  background: #ffffff;
  color: #123f68;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.calc-step-btn:hover {
  border-color: #123f68;
  background: #fff5c9;
}

.calc-stepper-value {
  min-width: 24px;
  text-align: center;
  font-weight: 800;
  font-size: 16px;
  color: #0b2d4b;
}

.calc-hint {
  font-size: 12.5px;
  color: #17324a;
  opacity: 0.6;
}

.calc-check {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #17324a;
  cursor: pointer;
  user-select: none;
}

.calc-check.disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.calc-check input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.calc-check-box {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  border: 1.5px solid rgba(18, 63, 104, 0.35);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: transparent;
  background: #ffffff;
  transition: all 0.15s ease;
}

.calc-check input:checked+.calc-check-box {
  background: #123f68;
  border-color: #123f68;
  color: #ffffff;
}

@media (max-width: 720px) {
  .calc-route-grid {
    grid-template-columns: 1fr;
  }

  .calc-row {
    grid-template-columns: 1fr;
  }
}
</style>
