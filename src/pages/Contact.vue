<template>
  <q-page class="vg-contact-page">
    <!-- Section 1: Hero -->
    <section class="vg-contact-hero">
      <div class="vg-container">
        <p class="vg-eyebrow vg-contact-eyebrow">CONTACT</p>
        <h1 class="vg-contact-h1">
          EASY TO<br>
          REACH<br>
          QUICK TO<br>
          RESPOND
        </h1>
      </div>
    </section>

    <!-- Section 2: Talk To Us + Quote Form -->
    <section id="quote" class="vg-contact-form-sec">
      <div class="vg-container vg-contact-grid">
        <div class="vg-contact-left">
          <p class="vg-eyebrow vg-talk-eyebrow">TALK TO US</p>
          <h2 class="vg-talk-h2">
            However you<br>
            prefer to<br>
            <span class="vg-talk-accent">contact us</span>
          </h2>
          <p class="vg-talk-note">
            The final phone number, email address and WhatsApp link still need to be supplied.
          </p>
        </div>

        <div class="vg-form-box">
          <form @submit.prevent="submitForm" class="vg-form">
            <div class="vg-form-row-2">
              <div class="vg-field">
                <label for="vg-name">Full Name <span>*</span></label>
                <input
                  id="vg-name"
                  v-model="form.name"
                  type="text"
                  placeholder="Name"
                  required
                  class="vg-pill-input"
                >
              </div>
              <div class="vg-field">
                <label for="vg-phone">Phone <span>*</span></label>
                <div class="vg-phone-input-wrap">
                  <span class="vg-phone-globe" aria-hidden="true">🌐 ▾</span>
                  <input
                    id="vg-phone"
                    v-model="form.phone"
                    type="tel"
                    placeholder=""
                    required
                    class="vg-pill-input vg-phone-input"
                  >
                </div>
              </div>
            </div>

            <div class="vg-field">
              <label for="vg-email">Email <span>*</span></label>
              <input
                id="vg-email"
                v-model="form.email"
                type="email"
                placeholder="you@example.com"
                required
                class="vg-pill-input"
              >
            </div>

            <div class="vg-form-row-2">
              <div class="vg-field">
                <label for="vg-date">Moving Date <span>*</span></label>
                <input
                  id="vg-date"
                  v-model="form.moveDate"
                  type="text"
                  placeholder="mm/dd/yy"
                  required
                  onfocus="this.type='date'"
                  onblur="if(!this.value)this.type='text'"
                  class="vg-pill-input"
                >
              </div>
              <div class="vg-field">
                <label for="vg-type">Move Type <span>*</span></label>
                <select id="vg-type" v-model="form.moveType" required class="vg-pill-input vg-select">
                  <option value="House Removals">House Removals</option>
                  <option value="Packing + Moving">Packing + Moving</option>
                  <option value="Man & Van / Small Move">Man &amp; Van / Small Move</option>
                  <option value="Long - Distance UK">Long - Distance UK</option>
                </select>
              </div>
            </div>

            <div class="vg-field">
              <label for="vg-message">Tell us about your move</label>
              <textarea
                id="vg-message"
                v-model="form.details"
                rows="3"
                placeholder="Addresses, property size, access, special items, timing..."
                class="vg-textarea-input"
              ></textarea>
            </div>

            <div class="vg-form-submit-row">
              <button type="submit" class="vg-submit-btn" :disabled="submitting">
                {{ submitting ? 'SENDING...' : 'SEND QUOTE REQUEST →' }}
              </button>
            </div>

            <p v-if="submitted" class="vg-form-success">
              Thank you! Your quote request has been received. We will reply shortly.
            </p>
          </form>
        </div>
      </div>

      <!-- Subtle bottom curved accent matching reference -->
      <div class="vg-contact-wave" aria-hidden="true"></div>
    </section>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  phone: '',
  email: '',
  moveDate: '',
  moveType: 'House Removals',
  details: ''
})

const submitting = ref(false)
const submitted = ref(false)

const submitForm = () => {
  submitting.value = true
  setTimeout(() => {
    submitting.value = false
    submitted.value = true
  }, 400)
}
</script>

<style scoped>
/* 1. Hero */
.vg-contact-hero {
  background-color: #f8f6f0;
  min-height: 689px;
  padding: 82px 0 90px;
}

.vg-contact-eyebrow {
  color: #0b2d4b;
  font-weight: 700;
  margin-bottom: 6px;
}

.vg-contact-h1 {
  font-size: clamp(48px, 9.5vw, 131.34px);
  font-weight: 900;
  line-height: 1;
  color: #0b2d4b;
  text-transform: uppercase;
  margin: 0;
}

/* 2. Form Section */
.vg-contact-form-sec {
  position: relative;
  background-color: #123f68;
  min-height: 725px;
  padding: 42px 0 110px;
  overflow: hidden;
}

.vg-contact-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 620px;
  gap: 50px;
  align-items: start;
}

.vg-talk-eyebrow {
  color: #f8f6f0;
  font-weight: 700;
  margin-bottom: 8px;
}

.vg-talk-h2 {
  font-size: clamp(34px, 5.53vw, 76.45px);
  font-weight: 900;
  line-height: 1.05;
  color: #f8f6f0;
  margin: 0 0 28px;
}

.vg-talk-accent {
  color: #f6c944;
}

.vg-talk-note {
  font-size: 17.48px;
  line-height: 1.55;
  color: #f8f6f0;
  max-width: 384px;
  margin: 0;
}

.vg-form-box {
  border: 2px solid #f6c944;
  border-radius: 24px;
  padding: 26px 28px 24px;
}

.vg-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.vg-form-row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.vg-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.vg-field label {
  font-size: 16px;
  font-weight: 700;
  color: #f6c944;
}

.vg-pill-input {
  width: 100%;
  height: 40px;
  background-color: #ffffff;
  color: #17324a;
  border: none;
  border-radius: 50px;
  padding: 0 18px;
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  outline: none;
}

.vg-pill-input::placeholder,
.vg-textarea-input::placeholder {
  color: #5b6e82;
}

.vg-phone-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
  background-color: #ffffff;
  border-radius: 50px;
}

.vg-phone-globe {
  padding-left: 14px;
  font-size: 14px;
  color: #17324a;
  flex-shrink: 0;
}

.vg-phone-input {
  padding-left: 8px;
}

.vg-select {
  appearance: auto;
  cursor: pointer;
}

.vg-textarea-input {
  width: 100%;
  min-height: 92px;
  background-color: #ffffff;
  color: #17324a;
  border: none;
  border-radius: 21px;
  padding: 12px 18px;
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  resize: vertical;
  outline: none;
}

.vg-form-submit-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 6px;
}

.vg-submit-btn {
  background-color: #f6c944;
  color: #123f68;
  border: 1px solid #ffffff;
  border-radius: 50px;
  padding: 12px 26px;
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.15s ease;
}

.vg-submit-btn:hover {
  transform: translateY(-1px);
}

.vg-form-success {
  color: #f6c944;
  font-size: 15px;
  font-weight: 600;
  margin: 4px 0 0;
  text-align: right;
}

.vg-contact-wave {
  position: absolute;
  bottom: -140px;
  left: -10%;
  width: 80%;
  height: 210px;
  background-color: #e6eaf0;
  border-radius: 50% 50% 0 0;
  pointer-events: none;
}

@media (max-width: 1060px) {
  .vg-contact-grid {
    grid-template-columns: 1fr;
  }
  .vg-contact-hero {
    min-height: 400px;
  }
}

@media (max-width: 600px) {
  .vg-form-row-2 {
    grid-template-columns: 1fr;
  }
  .vg-form-box {
    padding: 20px 18px;
  }
}
</style>
