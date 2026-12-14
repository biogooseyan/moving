<template>
  <div class="calc-step">
    <header class="calc-step-head">
      <h2 class="calc-step-title">Your quote summary</h2>
      <p class="calc-step-sub">Indicative estimate — we'll confirm a final fixed quote after a quick review.</p>
    </header>

    <div class="calc-summary-grid">
      <div class="calc-summary-left">
        <div class="calc-summary-route">
          <div class="calc-route-point">
            <span class="calc-route-dot from">
              <CalcIcon name="pin" :size="14" />
            </span>
            <span class="calc-route-label">From</span>
            <span class="calc-route-value">{{ state.route.from || 'Not provided' }}</span>
          </div>
          <div class="calc-route-point">
            <span class="calc-route-dot to">
              <CalcIcon name="pin" :size="14" />
            </span>
            <span class="calc-route-label">To</span>
            <span class="calc-route-value">{{ state.route.to || 'Not provided' }}</span>
          </div>
          <div v-if="!isPacking" class="calc-route-point">
            <span class="calc-route-dot dist">
              <CalcIcon name="route" :size="14" />
            </span>
            <span class="calc-route-label">Distance</span>
            <span class="calc-route-value">{{ result.distanceMiles }} miles</span>
          </div>
        </div>

        <div class="calc-included">
          <span class="calc-included-title">Included in every move</span>
          <span class="calc-included-item">
            <CalcIcon name="shield" :size="16" /> Goods in Transit &amp; Public Liability insurance
          </span>
          <span class="calc-included-item">
            <CalcIcon name="layers" :size="16" /> Transit blankets &amp; straps
          </span>
        </div>

        <div class="calc-price-toggle">
          <button v-for="option in priceOptions" :key="option.value" type="button" class="calc-price-btn"
            :class="{ active: state.payment === option.value }" @click="$emit('update', 'payment', option.value)">
            <CalcIcon :name="option.icon" :size="18" />
            <span class="calc-price-btn-body">
              <span class="calc-price-btn-title">{{ option.title }}</span>
              <span class="calc-price-btn-desc">{{ option.desc }}</span>
            </span>
            <span class="calc-price-btn-value">{{ option.value === 'hourly' ? hourlyLabel : fixedLabel }}</span>
          </button>
        </div>
      </div>

      <div class="calc-summary-right">
        <p class="calc-form-title">Where should we send it?</p>

        <label class="calc-field">
          <span class="calc-label">Full name *</span>
          <input :value="contact.name" type="text" class="calc-input" autocomplete="name" placeholder="Your name"
            @input="onContact('name', $event.target.value)">
          <span v-if="errors.name && touched" class="calc-error">{{ errors.name }}</span>
        </label>

        <label class="calc-field">
          <span class="calc-label">Phone *</span>
          <input :value="contact.phone" type="tel" class="calc-input" autocomplete="tel" placeholder="+44 7700 900000"
            @input="onContact('phone', $event.target.value)">
          <span v-if="errors.phone && touched" class="calc-error">{{ errors.phone }}</span>
        </label>

        <label class="calc-check">
          <input type="checkbox" :checked="contact.whatsapp" @change="onContact('whatsapp', $event.target.checked)">
          <span class="calc-check-box">
            <CalcIcon name="check" :size="14" />
          </span>
          <span class="calc-check-label">Send my quote by WhatsApp</span>
        </label>

        <label class="calc-field">
          <span class="calc-label">Email *</span>
          <input :value="contact.email" type="email" class="calc-input" autocomplete="email" placeholder="you@email.com"
            @input="onContact('email', $event.target.value)">
          <span v-if="errors.email && touched" class="calc-error">{{ errors.email }}</span>
        </label>

        <label class="calc-field">
          <span class="calc-label">Notes / photos or video link</span>
          <textarea :value="contact.notes" class="calc-input calc-textarea" rows="3"
            placeholder="Access details, heavy items, links to photos…"
            @input="onContact('notes', $event.target.value)"></textarea>
        </label>

        <div class="calc-submit">
          <div class="calc-submit-price">
            <span class="calc-submit-label">Estimated total</span>
            <span class="calc-submit-value">{{ activePrice }}</span>
          </div>
          <button type="button" class="calc-submit-btn" :disabled="submitting" @click="submit">
            <span>{{ submitting ? 'Sending…' : 'Lock in my quote' }}</span>
            <CalcIcon name="arrow-right" :size="20" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import CalcIcon from './QIcon.vue'
import { formatMoney, inventoryConfig } from '../../utils/quoteCalculator.js'

const props = defineProps({
  state: { type: Object, required: true },
  result: { type: Object, required: true },
  contact: { type: Object, default: () => ({}) },
  errors: { type: Object, default: () => ({}) },
  touched: { type: Boolean, default: false },
  submitting: { type: Boolean, default: false }
})
const emit = defineEmits(['update', 'update-contact', 'submit'])

const isPacking = computed(() => props.state.service === 'packing')

const hourlyLabel = `From ${formatMoney(inventoryConfig.pricing.hourly_rate_label)}/hr`
const fixedLabel = formatMoney(props.result.fixedPrice)

const priceOptions = [
  { value: 'hourly', title: 'Hourly rate', desc: 'Pay for time used, min 3 hours', icon: 'clock' },
  { value: 'fixed', title: 'Fixed price', desc: 'Locked in, no traffic surcharges', icon: 'lock' }
]

const activePrice = computed(() => {
  if (!props.result.hasItems) return 'Add your items to see a price'
  return props.state.payment === 'fixed'
    ? formatMoney(props.result.fixedPrice)
    : `${formatMoney(props.result.low)} – ${formatMoney(props.result.high)}`
})

const onContact = (field, value) => emit('update-contact', field, value)
const submit = () => emit('submit')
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

.calc-summary-grid {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 16px;
}

.calc-summary-left {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.calc-summary-route {
  border: 1.5px solid rgba(18, 63, 104, 0.16);
  border-radius: 16px;
  padding: 8px 16px;
  background: #ffffff;
}

.calc-route-point {
  display: grid;
  grid-template-columns: 26px 72px 1fr;
  align-items: center;
  gap: 6px;
  padding: 10px 0;
}

.calc-route-point+.calc-route-point {
  border-top: 1px dashed rgba(18, 63, 104, 0.14);
}

.calc-route-dot {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
}

.calc-route-dot.from {
  background: #123f68;
}

.calc-route-dot.to {
  background: #b5652f;
}

.calc-route-dot.dist {
  background: #f6c944;
  color: #123f68;
}

.calc-route-label {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #17324a;
  opacity: 0.6;
}

.calc-route-value {
  font-size: 14.5px;
  font-weight: 700;
  color: #0b2d4b;
}

.calc-included {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 16px;
  border-radius: 16px;
  background: #f3f8f0;
  border: 1.5px solid rgba(46, 106, 77, 0.18);
}

.calc-included-title {
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #2e6a4d;
}

.calc-included-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  color: #1d3a2c;
  font-weight: 500;
}

.calc-price-toggle {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.calc-price-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  text-align: left;
  padding: 12px 14px;
  border-radius: 14px;
  border: 1.5px solid rgba(18, 63, 104, 0.16);
  background: #ffffff;
  cursor: pointer;
  font-family: inherit;
  color: #123f68;
  transition: all 0.15s ease;
}

.calc-price-btn.active {
  border-color: #123f68;
  background: #fdf6df;
}

.calc-price-btn-body {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.calc-price-btn-title {
  font-size: 14.5px;
  font-weight: 800;
  color: #0b2d4b;
}

.calc-price-btn-desc {
  font-size: 11.5px;
  color: #17324a;
  opacity: 0.65;
}

.calc-price-btn-value {
  font-size: 15px;
  font-weight: 800;
  color: #123f68;
  white-space: nowrap;
}

.calc-summary-right {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border-radius: 16px;
  border: 1.5px solid rgba(18, 63, 104, 0.16);
  background: #ffffff;
}

.calc-form-title {
  font-size: 15px;
  font-weight: 800;
  color: #0b2d4b;
  margin: 0 0 2px;
}

.calc-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.calc-label {
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #17324a;
  opacity: 0.66;
}

.calc-input {
  width: 100%;
  min-height: 42px;
  border-radius: 11px;
  border: 1.5px solid rgba(18, 63, 104, 0.18);
  background: #f8f6f0;
  font-family: inherit;
  font-size: 14.5px;
  font-weight: 500;
  color: #0b2d4b;
  padding: 9px 12px;
}

.calc-input:focus {
  outline: none;
  border-color: #123f68;
  background: #ffffff;
}

.calc-textarea {
  resize: vertical;
}

.calc-error {
  font-size: 12px;
  color: #b03a22;
  font-weight: 600;
}

.calc-check {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  font-weight: 600;
  color: #17324a;
  cursor: pointer;
  user-select: none;
}

.calc-check input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.calc-check-box {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  border: 1.5px solid rgba(18, 63, 104, 0.35);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: transparent;
  background: #ffffff;
  flex-shrink: 0;
}

.calc-check input:checked+.calc-check-box {
  background: #123f68;
  border-color: #123f68;
  color: #ffffff;
}

.calc-submit {
  margin-top: 6px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.calc-submit-price {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.calc-submit-label {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #17324a;
  opacity: 0.65;
}

.calc-submit-value {
  font-size: 24px;
  font-weight: 900;
  color: #0b2d4b;
}

.calc-submit-btn {
  width: 100%;
  height: 54px;
  border: none;
  border-radius: 999px;
  background: linear-gradient(135deg, #b5652f 0%, #8f4a20 100%);
  color: #ffffff;
  font-family: inherit;
  font-size: 16px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(143, 74, 32, 0.32);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.calc-submit-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 14px 28px rgba(143, 74, 32, 0.4);
}

.calc-submit-btn:disabled {
  opacity: 0.7;
  cursor: wait;
}

@media (max-width: 860px) {
  .calc-summary-grid {
    grid-template-columns: 1fr;
  }
}
</style>
