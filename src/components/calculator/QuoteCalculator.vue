<template>
  <q-dialog v-model="isOpen" maximized transition-show="slide-up" transition-hide="slide-down"
    :no-backdrop-dismiss="false" @hide="onHide">
    <section class="calc-shell" role="dialog" aria-modal="true" aria-label="Get a quote calculator">
      <!-- Header -->
      <header class="calc-header">
        <div class="calc-header-inner">
          <div class="calc-header-brand">
            <p class="calc-header-eyebrow">VAN GOGH REMOVALS</p>
            <p class="calc-header-title">Your moving quote</p>
          </div>

          <div class="calc-progress">
            <div class="calc-progress-track">
              <span class="calc-progress-fill" :style="{ width: progressPercent + '%' }" />
            </div>
            <div class="calc-progress-meta">
              <span class="calc-progress-step">Step {{ currentStepIndex + 1 }} of {{ activeSteps.length }}</span>
              <span class="calc-progress-name">{{ currentStep.title }}</span>
            </div>
          </div>

          <button type="button" class="calc-close" aria-label="Close calculator" @click="requestClose">
            <CalcIcon name="close" :size="22" />
          </button>
        </div>
      </header>

      <!-- Body -->
      <div ref="scrollEl" class="calc-body">
        <div class="calc-body-inner">
          <div v-if="isDone" class="calc-success">
            <div class="calc-success-icon">
              <CalcIcon name="check" :size="38" />
            </div>
            <h2 class="calc-success-title">Your quote is on its way</h2>
            <p class="calc-success-text">
              Thanks {{ contact.name || 'for reaching out' }} — we've got your details and will come back with a final
              fixed quote shortly. Need something urgent? Message us on WhatsApp.
            </p>
            <div class="calc-success-actions">
              <a :href="whatsappLink" target="_blank" rel="noopener" class="calc-btn calc-btn-secondary">
                <CalcIcon name="chat" :size="18" /> WhatsApp us
              </a>
              <button type="button" class="calc-btn calc-btn-primary" @click="requestClose">Back to site</button>
            </div>
          </div>

          <template v-else>
            <StepService v-if="currentStep.key === 'service'" :model-value="state.service"
              @update:model-value="setService" />
            <StepRoute v-else-if="currentStep.key === 'route'" :model-value="state.route" :errors="errors"
              :service="state.service" @update="updateRoute" />
            <StepInventory v-else-if="currentStep.key === 'inventory'" :model-value="inventoryModel"
              @update="updateItem" @select-preset="selectPreset" @clear-items="clearItems" />
            <StepExtras v-else-if="currentStep.key === 'extras'" :model-value="state.extras" @update="updateExtra" />
            <StepSummary v-else-if="currentStep.key === 'summary'" :state="state" :result="result" :contact="contact"
              :errors="mergedErrors" :touched="contactTouched" :submitting="submitting" @update="updatePayment"
              @update-contact="updateContact" @submit="submitQuote" />
          </template>
        </div>
      </div>

      <!-- Sticky footer -->
      <footer v-if="!isDone" class="calc-footer">
        <div class="calc-footer-inner">
          <button type="button" class="calc-btn calc-btn-ghost" :disabled="currentStepIndex === 0" @click="goBack">
            <CalcIcon name="arrow-left" :size="18" />
            <span>Back</span>
          </button>

          <div class="calc-live">
            <div class="calc-live-price">
              <span class="calc-live-label">{{ isLastStep ? 'Your estimate' : 'Estimated total' }}</span>
              <span v-if="hasVolume" class="calc-live-value">
                <span class="calc-live-from">from</span>
                {{ formatMoney(result.low) }}<span class="calc-live-range"> – {{ formatMoney(result.high) }}</span>
              </span>
              <span v-else class="calc-live-value calc-live-pending">Not calculated yet</span>
            </div>
            <div v-if="hasVolume">
              <div class="calc-live-meta">
                <span class="calc-live-chip">
                  <CalcIcon name="crew" :size="14" /> {{ crewLabel(result) }}
                </span>
                <span class="calc-live-chip">
                  <CalcIcon name="layers" :size="14" /> {{ result.volumeM3 }} m³
                </span>
                <span v-if="currentStep.key === 'summary'" class="calc-live-chip">
                  <CalcIcon name="clock" :size="14" /> {{ result.estHours }}h
                </span>
              </div>
            </div>
            <p v-else-if="!missingHint" class="calc-live-hint calc-live-hint-neutral">
              <CalcIcon name="info" :size="14" /> Add your items for a crew &amp; van recommendation
            </p>
            <p v-if="missingHint" class="calc-live-hint">
              <CalcIcon name="info" :size="14" /> {{ missingHint }}
            </p>
          </div>

          <button v-if="!isLastStep" type="button" class="calc-btn calc-btn-primary" :disabled="!canProceed"
            :title="missingHint || undefined" @click="goNext">
            <span>Next</span>
            <CalcIcon name="arrow-right" :size="18" />
          </button>
          <button v-else type="button" class="calc-btn calc-btn-accent" :disabled="submitting" @click="submitQuote">
            <span>{{ submitting ? 'Sending…' : 'Lock in my quote' }}</span>
            <CalcIcon name="lock" :size="18" />
          </button>
        </div>
      </footer>
    </section>
  </q-dialog>
</template>

<script setup>
import { ref, reactive, computed, watch, nextTick } from 'vue'
import CalcIcon from './QIcon.vue'
import StepService from './StepService.vue'
import StepRoute from './StepRoute.vue'
import StepInventory from './StepInventory.vue'
import StepExtras from './StepExtras.vue'
import StepSummary from './StepSummary.vue'
import { calculateQuote, getQuickPreset, formatMoney, crewLabel } from '../../utils/quoteCalculator.js'

const props = defineProps({
  modelValue: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue'])

const WHATSAPP_NUMBER = '447388863243'

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const steps = [
  { key: 'service', title: 'Service type' },
  { key: 'route', title: 'Route & access' },
  { key: 'inventory', title: 'Inventory & volume' },
  { key: 'extras', title: 'Extras & date' },
  { key: 'summary', title: 'Summary & quote' }
]

const state = reactive({
  // Nothing is pre-selected: the customer must choose a service type.
  service: '',
  route: {
    from: '',
    fromFloor: 'ground',
    fromLift: false,
    fromParking: 'close',
    to: '',
    toFloor: 'ground',
    toLift: false,
    toParking: 'close',
    extraStops: 0,
    euDestination: false
  },
  inventory: {
    preset: null,
    items: {}
  },
  extras: {
    moveDate: '',
    flexibleDate: false,
    packing: 'none',
    materials: false,
    assemblyUnits: 0,
    storage: false,
    travelInVan: false
  },
  payment: 'hourly'
})

const contact = reactive({
  name: '',
  phone: '',
  email: '',
  notes: '',
  whatsapp: true
})

const contactTouched = ref(false)
const submitting = ref(false)
const isDone = ref(false)
const stepKey = ref('service')
const routeAttempted = ref(false)
const scrollEl = ref(null)

// Packing-only jobs skip route/vehicle steps (see calculator.md step 1).
const activeSteps = computed(() =>
  state.service === 'packing' ? steps.filter((s) => s.key !== 'route') : steps
)

const currentStepIndex = computed(() => {
  const idx = activeSteps.value.findIndex((s) => s.key === stepKey.value)
  return idx === -1 ? 0 : idx
})

const currentStep = computed(() => activeSteps.value[currentStepIndex.value])
const isLastStep = computed(() => currentStepIndex.value === activeSteps.value.length - 1)

const progressPercent = computed(
  () => ((currentStepIndex.value + 1) / activeSteps.value.length) * 100
)

const result = computed(() => calculateQuote(state))

const inventoryModel = computed(() => ({
  preset: state.inventory.preset,
  items: state.inventory.items
}))

const errors = computed(() => {
  const list = {}
  if (routeAttempted.value && state.service && state.service !== 'packing') {
    if (!state.route.from.trim()) list.from = 'Please add a starting postcode or city'
    if (!state.route.to.trim()) list.to = 'Please add a destination postcode or city'
  }
  return list
})

const whatsappLink = computed(() => {
  const text = [
    `Hi VAN GOgh, I'd like to book my move.`,
    `${state.route.from || 'From'} → ${state.route.to || 'To'}`,
    `Estimate: ${formatMoney(result.value.low)}–${formatMoney(result.value.high)}`,
    `Crew: ${crewLabel(result.value)}`
  ].join('\n')
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
})

const scrollToTop = async () => {
  await nextTick()
  if (scrollEl.value) scrollEl.value.scrollTop = 0
}

const setService = (service) => {
  state.service = service
  if (service !== 'long_distance') state.route.euDestination = false
  // Route answers only matter when the route step is part of this flow.
  if (service === 'packing') routeAttempted.value = false
  // Keep step index sane when route is removed.
  if (!activeSteps.value.some((s) => s.key === stepKey.value)) stepKey.value = 'inventory'
}

const updateRoute = (field, value) => {
  state.route[field] = value
  if (field === 'fromFloor' || field === 'toFloor') {
    const side = field.startsWith('from') ? 'fromLift' : 'toLift'
    if (value === 'ground') state.route[side] = false
  }
}

const updateExtra = (field, value) => {
  state.extras[field] = value
  if (field === 'flexibleDate' && value) state.extras.moveDate = ''
}

const updatePayment = (field, value) => {
  state[field] = value
}

const updateContact = (field, value) => {
  contact[field] = value
  if (field in contact) contactTouched.value = true
}

const updateItem = (id, qty) => {
  if (qty > 0) state.inventory.items[id] = qty
  else delete state.inventory.items[id]
  state.inventory.preset = null
}

const clearItems = () => {
  state.inventory.items = {}
  state.inventory.preset = null
}

const selectPreset = (id) => {
  if (state.inventory.preset === id) {
    clearItems()
    return
  }
  const preset = getQuickPreset(id)
  if (!preset) return
  state.inventory.preset = id
  state.inventory.items = { ...preset.items }
}

const validateRoute = () => {
  if (currentStep.value.key !== 'route') return true
  routeAttempted.value = true
  return !errors.value.from && !errors.value.to
}

const canProceed = computed(() => {
  const key = currentStep.value.key
  if (key === 'service') return Boolean(state.service)
  if (key === 'route') {
    return Boolean(state.route.from.trim() && state.route.to.trim())
  }
  if (key === 'inventory') return Object.keys(state.inventory.items).length > 0
  return true
})

// Explains what is still missing, so the Next button never looks broken.
const missingHint = computed(() => {
  const key = currentStep.value.key
  if (key === 'service' && !state.service) return 'Choose a service type to continue'
  if (key === 'route') {
    if (!state.route.from.trim()) return 'Add the postcode or city you are moving from'
    if (!state.route.to.trim()) return 'Add the postcode or city you are moving to'
  }
  if (key === 'inventory' && !Object.keys(state.inventory.items).length) {
    return 'Pick a home size or add at least one item'
  }
  return ''
})

const goNext = () => {
  if (!validateRoute() || !canProceed.value) return
  if (isLastStep.value) {
    submitQuote()
    return
  }
  stepKey.value = activeSteps.value[currentStepIndex.value + 1].key
  scrollToTop()
}

const goBack = () => {
  if (currentStepIndex.value === 0) return
  stepKey.value = activeSteps.value[currentStepIndex.value - 1].key
  scrollToTop()
}

const validateContact = () => {
  const list = {}
  if (!contact.name.trim()) list.name = 'Please add your name'
  if (!/^[+\d][\d\s\-()]{6,}$/.test(contact.phone.trim())) list.phone = 'Please add a valid phone number'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())) list.email = 'Please add a valid email'
  return list
}

const contactErrors = ref({})

const mergedErrors = computed(() => ({ ...errors.value, ...contactErrors.value }))

// The crew/van chips only make sense once some items are in the inventory.
const hasVolume = computed(() => result.value.volumeM3 > 0)

const submitQuote = async () => {
  if (currentStep.value.key !== 'summary') {
    stepKey.value = 'summary'
    scrollToTop()
    return
  }
  contactTouched.value = true
  contactErrors.value = validateContact()
  if (Object.keys(contactErrors.value).length) return

  submitting.value = true
  // No backend yet: hand the quote to our WhatsApp channel.
  await new Promise((resolve) => setTimeout(resolve, 700))
  submitting.value = false
  isDone.value = true
  window.open(whatsappLink.value, '_blank', 'noopener')
  scrollToTop()
}

const requestClose = () => {
  isOpen.value = false
}

const onHide = () => {
  resetStep()
}

// Closing always returns the calculator to step 1. Answers are kept so a
// customer who closes by accident does not lose their inventory.
const resetStep = () => {
  isDone.value = false
  stepKey.value = activeSteps.value[0].key
  routeAttempted.value = false
  contactTouched.value = false
  contactErrors.value = {}
}

// Pass validation errors into the summary form.
watch(isOpen, (open) => {
  if (open) scrollToTop()
})

defineExpose({ state })
</script>

<style scoped>
.calc-shell {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  max-height: 100vh;
  background: #f8f5ee;
  font-family: 'Inter', sans-serif;
  color: #0b2d4b;
  /* Quasar sets pointer-events:none on .q-dialog__inner while the dialog
     animates; that value is inherited, so the whole calculator stops being
     clickable. Re-enable it for the dialog content. */
  pointer-events: auto;
}

/* Header */
.calc-header {
  flex-shrink: 0;
  background: #0b2d4b;
  color: #f8f6f0;
  padding: 14px 0 16px;
  box-shadow: 0 2px 0 rgba(246, 201, 68, 0.35);
}

.calc-header-inner {
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: 1fr minmax(0, 420px) 44px;
  align-items: center;
  gap: 24px;
}

.calc-header-eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #f6c944;
  margin: 0 0 2px;
}

.calc-header-title {
  font-family: 'Manrope', 'Inter', sans-serif;
  font-size: 20px;
  font-weight: 800;
  margin: 0;
  line-height: 1.1;
}

.calc-progress-track {
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  overflow: hidden;
}

.calc-progress-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #f6c944, #d98b4b);
  transition: width 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.calc-progress-meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 7px;
  font-size: 12px;
}

.calc-progress-step {
  font-weight: 700;
  color: #f6c944;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.calc-progress-name {
  color: rgba(248, 246, 240, 0.75);
  font-weight: 500;
}

.calc-close {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: transparent;
  color: #f8f6f0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  justify-self: end;
  transition: background 0.15s ease;
}

.calc-close:hover {
  background: rgba(255, 255, 255, 0.12);
}

/* Body */
.calc-body {
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.calc-body-inner {
  max-width: 1080px;
  margin: 0 auto;
  padding: 26px 24px 32px;
}

/* Footer */
.calc-footer {
  flex-shrink: 0;
  background: #ffffff;
  border-top: 1px solid rgba(18, 63, 104, 0.12);
  box-shadow: 0 -8px 24px rgba(11, 45, 75, 0.06);
  padding-bottom: env(safe-area-inset-bottom, 0);
}

.calc-footer-inner {
  max-width: 1080px;
  margin: 0 auto;
  padding: 12px 24px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 18px;
}

.calc-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 999px;
  font-family: inherit;
  font-size: 15px;
  font-weight: 800;
  padding: 0 24px;
  height: 50px;
  cursor: pointer;
  border: none;
  transition: transform 0.15s ease, background 0.15s ease, opacity 0.15s ease;
  white-space: nowrap;
}

.calc-btn:hover:not(:disabled) {
  transform: translateY(-1px);
}

.calc-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.calc-btn-ghost {
  background: transparent;
  border: 1.5px solid rgba(18, 63, 104, 0.22);
  color: #123f68;
}

.calc-btn-primary {
  background: #123f68;
  color: #f8f6f0;
}

.calc-btn-accent {
  background: linear-gradient(135deg, #b5652f 0%, #8f4a20 100%);
  color: #ffffff;
  box-shadow: 0 8px 20px rgba(143, 74, 32, 0.3);
}

.calc-btn-secondary {
  background: #25d366;
  color: #0b2d4b;
  text-decoration: none;
}

.calc-live {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 0;
}

.calc-live-price {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.calc-live-label {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #17324a;
  opacity: 0.6;
}

.calc-live-value {
  font-size: 22px;
  font-weight: 900;
  color: #0b2d4b;
  line-height: 1;
}

.calc-live-from {
  font-size: 12px;
  font-weight: 600;
  color: #17324a;
  opacity: 0.55;
}

.calc-live-range {
  font-size: 15px;
  font-weight: 700;
  color: #17324a;
  opacity: 0.7;
}

.calc-live-meta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}

.calc-live-chip-accent {
  background: #fff5c9;
  color: #8f4a20;
}

.calc-live-hint {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 2px 0 0;
  font-size: 12.5px;
  font-weight: 600;
  color: #8f4a20;
}

.calc-live-hint-neutral {
  color: #17324a;
  opacity: 0.65;
  font-weight: 500;
}

.calc-live-pending {
  font-size: 16px;
  font-weight: 700;
  color: #17324a;
  opacity: 0.55;
}

.calc-live-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 600;
  color: #123f68;
  background: #f1f4ef;
  border-radius: 999px;
  padding: 3px 10px;
  white-space: nowrap;
}

/* Success */
.calc-success {
  max-width: 520px;
  margin: 48px auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.calc-success-icon {
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: #2e6a4d;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.calc-success-title {
  font-size: 28px;
  font-weight: 800;
  margin: 0;
  color: #0b2d4b;
}

.calc-success-text {
  font-size: 15.5px;
  line-height: 1.6;
  color: #17324a;
  margin: 0;
}

.calc-success-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 8px;
}

@media (max-width: 760px) {
  .calc-header-inner {
    grid-template-columns: 1fr 44px;
    grid-template-areas:
      'brand close'
      'progress progress';
    gap: 10px 12px;
    padding: 0 16px;
  }

  .calc-header-brand {
    grid-area: brand;
  }

  .calc-close {
    grid-area: close;
  }

  .calc-progress {
    grid-area: progress;
  }

  .calc-header-title {
    font-size: 18px;
  }

  .calc-body-inner {
    padding: 18px 16px 24px;
  }

  .calc-footer-inner {
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      'live live'
      'back next';
    gap: 10px;
    padding: 10px 14px;
  }

  .calc-live {
    grid-area: live;
    align-items: flex-start;
  }

  .calc-live-meta {
    justify-content: flex-start;
  }

  .calc-footer-inner>.calc-btn-ghost {
    grid-area: back;
  }

  .calc-footer-inner>.calc-btn-primary,
  .calc-footer-inner>.calc-btn-accent {
    grid-area: next;
  }

  .calc-btn {
    height: 48px;
    padding: 0 16px;
    font-size: 14px;
  }

  .calc-live-value {
    font-size: 20px;
  }
}
</style>
