<template>
  <div class="calc-step">
    <header class="calc-step-head">
      <h2 class="calc-step-title">Services &amp; moving date</h2>
      <p class="calc-step-sub">Add anything you'd like us to handle so your quote covers the whole job.</p>
    </header>

    <div class="calc-block">
      <div class="calc-block-head">
        <span class="calc-block-title"><CalcIcon name="calendar" :size="18" /> Moving date</span>
        <label class="calc-check">
          <input
            type="checkbox"
            :checked="modelValue.flexibleDate"
            @change="$emit('update', 'flexibleDate', $event.target.checked)"
          >
          <span class="calc-check-box"><CalcIcon name="check" :size="14" /></span>
          <span class="calc-check-label">Date not fixed yet</span>
        </label>
      </div>
      <input
        type="date"
        class="calc-input"
        :value="modelValue.moveDate"
        :disabled="modelValue.flexibleDate"
        @input="$emit('update', 'moveDate', $event.target.value)"
      >
    </div>

    <div class="calc-block">
      <span class="calc-block-title"><CalcIcon name="packing" :size="18" /> Packing</span>
      <div class="calc-pack-grid">
        <button
          v-for="option in packingOptions"
          :key="option.value"
          type="button"
          class="calc-pack"
          :class="{ selected: modelValue.packing === option.value }"
          @click="$emit('update', 'packing', option.value)"
        >
          <span class="calc-pack-title">{{ option.title }}</span>
          <span class="calc-pack-desc">{{ option.desc }}</span>
        </button>
      </div>

      <label class="calc-check calc-check-inline">
        <input
          type="checkbox"
          :checked="modelValue.materials"
          @change="$emit('update', 'materials', $event.target.checked)"
        >
        <span class="calc-check-box"><CalcIcon name="check" :size="14" /></span>
        <span class="calc-check-label">I need boxes, wrap &amp; tape supplied</span>
      </label>
    </div>

    <div class="calc-block">
      <div class="calc-block-head">
        <span class="calc-block-title"><CalcIcon name="archive" :size="18" /> Dismantling &amp; reassembly</span>
        <div class="calc-stepper-row">
          <button type="button" class="calc-step-btn" @click="changeAssembly(-1)">
            <CalcIcon name="minus" :size="16" />
          </button>
          <span class="calc-stepper-value">{{ modelValue.assemblyUnits }}</span>
          <button type="button" class="calc-step-btn" @click="changeAssembly(1)">
            <CalcIcon name="plus" :size="16" />
          </button>
        </div>
      </div>
      <p class="calc-hint">Beds, wardrobes and tables that need taking apart.</p>
    </div>

    <div class="calc-block calc-block-toggles">
      <label class="calc-check">
        <input
          type="checkbox"
          :checked="modelValue.storage"
          @change="$emit('update', 'storage', $event.target.checked)"
        >
        <span class="calc-check-box"><CalcIcon name="check" :size="14" /></span>
        <span class="calc-check-label"><CalcIcon name="storage" :size="16" /> Storage between homes</span>
      </label>

      <label class="calc-check">
        <input
          type="checkbox"
          :checked="modelValue.travelInVan"
          @change="$emit('update', 'travelInVan', $event.target.checked)"
        >
        <span class="calc-check-box"><CalcIcon name="check" :size="14" /></span>
        <span class="calc-check-label"><CalcIcon name="seat" :size="16" /> Travel in the van with the crew</span>
      </label>
    </div>
  </div>
</template>

<script setup>
import CalcIcon from './QIcon.vue'

const props = defineProps({
  modelValue: { type: Object, required: true }
})
const emit = defineEmits(['update'])

const packingOptions = [
  { value: 'none', title: 'No packing', desc: 'You pack everything yourself' },
  { value: 'fragile', title: 'Fragile only', desc: 'Mirrors, glassware, TVs & art' },
  { value: 'full', title: 'Full packing', desc: 'Our team packs your whole home' }
]

const changeAssembly = (delta) => {
  emit('update', 'assemblyUnits', Math.max(0, props.modelValue.assemblyUnits + delta))
}
</script>

<style scoped>
.calc-step { display: flex; flex-direction: column; gap: 16px; }
.calc-step-head { display: flex; flex-direction: column; gap: 6px; }

.calc-step-title {
  font-size: clamp(22px, 2.4vw, 30px);
  font-weight: 800;
  line-height: 1.15;
  color: #0b2d4b;
  margin: 0;
}

.calc-step-sub { font-size: 15px; line-height: 1.5; color: #17324a; opacity: 0.78; margin: 0; }

.calc-block {
  border: 1.5px solid rgba(18, 63, 104, 0.16);
  border-radius: 16px;
  padding: 16px;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.calc-block-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.calc-block-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 800;
  color: #0b2d4b;
}

.calc-input {
  width: 100%;
  max-width: 260px;
  height: 46px;
  border-radius: 12px;
  border: 1.5px solid rgba(18, 63, 104, 0.18);
  background: #f8f6f0;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  color: #0b2d4b;
  padding: 0 12px;
}

.calc-input:focus { outline: none; border-color: #123f68; background: #ffffff; }
.calc-input:disabled { opacity: 0.45; }

.calc-pack-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }

.calc-pack {
  text-align: left;
  padding: 12px;
  border-radius: 12px;
  border: 1.5px solid rgba(18, 63, 104, 0.16);
  background: #f8f6f0;
  cursor: pointer;
  font-family: inherit;
  display: flex;
  flex-direction: column;
  gap: 3px;
  transition: all 0.15s ease;
}

.calc-pack:hover { border-color: #123f68; }
.calc-pack.selected { background: #123f68; border-color: #123f68; }

.calc-pack-title { font-size: 14px; font-weight: 800; color: #0b2d4b; }
.calc-pack-desc { font-size: 11.5px; line-height: 1.35; color: #17324a; opacity: 0.7; }

.calc-pack.selected .calc-pack-title { color: #ffffff; }
.calc-pack.selected .calc-pack-desc { color: #f8f6f0; opacity: 0.8; }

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

.calc-check-inline { padding-top: 2px; }
.calc-check input { position: absolute; opacity: 0; pointer-events: none; }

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
  flex-shrink: 0;
  transition: all 0.15s ease;
}

.calc-check input:checked + .calc-check-box { background: #123f68; border-color: #123f68; color: #ffffff; }

.calc-check-label { display: inline-flex; align-items: center; gap: 6px; }

.calc-hint { font-size: 12.5px; color: #17324a; opacity: 0.6; margin: 0; }

.calc-stepper-row { display: flex; align-items: center; gap: 10px; }

.calc-step-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1.5px solid rgba(18, 63, 104, 0.25);
  background: #ffffff;
  color: #123f68;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.calc-step-btn:hover { border-color: #123f68; background: #fff5c9; }

.calc-stepper-value { min-width: 22px; text-align: center; font-weight: 800; font-size: 15px; color: #0b2d4b; }

.calc-block-toggles { gap: 14px; }

@media (max-width: 640px) {
  .calc-pack-grid { grid-template-columns: 1fr; }
  .calc-input { max-width: none; }
}
</style>
