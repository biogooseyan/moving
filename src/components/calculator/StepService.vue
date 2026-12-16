<template>
  <div class="calc-step">
    <header class="calc-step-head">
      <h2 class="calc-step-title">What kind of move is this?</h2>
      <p class="calc-step-sub">Choose the service closest to your plans — you can adjust the details next.</p>
    </header>

    <div class="calc-service-grid" role="radiogroup" aria-label="Service type">
      <button v-for="option in services" :key="option.id" type="button" class="calc-service-card" role="radio"
        :aria-checked="modelValue === option.id" :class="{ selected: modelValue === option.id }"
        @click="select(option.id)">
        <span class="calc-service-icon">
          <CalcIcon :name="option.icon" :size="30" />
        </span>
        <span class="calc-service-body">
          <span class="calc-service-title">{{ option.title }}</span>
          <span class="calc-service-desc">{{ option.desc }}</span>
        </span>
        <span class="calc-service-check" :class="{ on: modelValue === option.id }">
          <CalcIcon v-if="modelValue === option.id" name="check" :size="16" />
        </span>
      </button>
    </div>

    <p class="calc-note">
      <CalcIcon name="info" :size="16" />
      <span>Choose a move type to get started. Packing can be added as part of your move.</span>
    </p>
  </div>
</template>

<script setup>
import CalcIcon from './QIcon.vue'

defineProps({
  modelValue: { type: String, default: '' }
})
const emit = defineEmits(['update:modelValue'])

const select = (id) => emit('update:modelValue', id)

const services = [
  {
    id: 'house',
    icon: 'home',
    title: 'House Removals',
    desc: 'A full flat or house move, from loading to placing furniture in the right rooms.'
  },
  {
    id: 'man_van',
    icon: 'truck',
    title: 'Man & Van / Small Moves',
    desc: 'Single items, student moves, collections and deliveries with a flexible team.'
  },
  {
    id: 'long_distance',
    icon: 'route',
    title: 'Long-Distance & UK / EU',
    desc: 'Intercity moves across the UK, or a move into Europe.'
  }
]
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

.calc-service-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.calc-service-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  text-align: left;
  padding: 22px 20px;
  min-height: 200px;
  border-radius: 18px;
  border: 1.5px solid rgba(18, 63, 104, 0.16);
  background: #ffffff;
  cursor: pointer;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease,
    background-color 0.15s ease;
  font-family: inherit;
}

.calc-service-card:hover {
  border-color: rgba(18, 63, 104, 0.4);
  box-shadow: 0 10px 24px rgba(18, 63, 104, 0.1);
  transform: translateY(-2px);
}

.calc-service-card.selected {
  border-color: #123f68;
  background: #fdf6df;
  box-shadow: 0 10px 26px rgba(18, 63, 104, 0.14);
}

.calc-service-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: #fff5c9;
  color: #123f68;
  flex-shrink: 0;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.calc-service-card.selected .calc-service-icon {
  background: #123f68;
  color: #f6c944;
}

.calc-service-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-right: 0;
}

.calc-service-title {
  font-size: 17px;
  font-weight: 800;
  line-height: 1.25;
  color: #0b2d4b;
}

.calc-service-desc {
  font-size: 13.5px;
  line-height: 1.45;
  color: #17324a;
  opacity: 0.8;
}

.calc-service-check {
  position: absolute;
  top: 18px;
  right: 18px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 2px solid rgba(18, 63, 104, 0.28);
  background: #ffffff;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.calc-service-check.on {
  background: #123f68;
  border-color: #123f68;
}

.calc-note {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #17324a;
  opacity: 0.7;
  margin: 0;
}

@media (max-width: 860px) {
  .calc-service-grid {
    grid-template-columns: 1fr;
  }

  .calc-service-card {
    flex-direction: row;
    align-items: flex-start;
    gap: 14px;
    min-height: 0;
    padding: 16px;
  }

  .calc-service-body {
    padding-right: 20px;
  }

  .calc-service-check {
    top: 14px;
    right: 14px;
  }
}
</style>
