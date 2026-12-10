<template>
  <q-page class="vg-house-page">
    <!-- Section 1: Hero -->
    <section class="vg-hr-hero">
      <div class="vg-container vg-hr-hero-grid">
        <div>
          <p class="vg-hr-eyebrow">HOUSE REMOVALS IN LONDON</p>
          <h1 class="vg-hr-h1">
            MOVING<br>
            HOUSE<br>
            IS A BIG<br>
            DEAL<br>
            WE TREAT<br>
            IT LIKE<br>
            ONE
          </h1>
        </div>
        <div class="vg-hr-hero-img-wrap">
          <img
            src="https://static.wixstatic.com/media/67bf4e_980b8646ea4d4a4fad4b2994062dda58~mv2.jpeg/v1/fill/w_508,h_677,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_1026.jpeg"
            alt="House removals with boxes outside a London home"
            class="vg-hr-hero-img"
          >
        </div>
      </div>
    </section>

    <!-- Section 2: White Intro -->
    <section class="vg-hr-intro-sec">
      <div class="vg-container vg-hr-intro-inner">
        <h2 class="vg-hr-intro-h2">
          A MOVE BUILT <span class="vg-hr-accent">AROUND YOU</span>
        </h2>
        <p class="vg-hr-intro-text">
          Every move is different, so our service is flexible. Need us just to load, transport and unload? No problem. Need packing, furniture dismantling, storage or a complete moving service? We can take care of that too.
        </p>
        <p class="vg-hr-intro-bold">
          WE FIT OUR SERVICE AROUND YOUR MOVE, NOT YOUR MOVE AROUND OUR SERVICE.
        </p>
      </div>
    </section>

    <!-- Section 3: Navy Process -->
    <section class="vg-hr-process-sec">
      <div class="vg-container">
        <h2 class="vg-hr-proc-h2">
          FROM ONE HOME TO <span class="vg-hr-accent">ANOTHER.</span>
        </h2>

        <div class="vg-proc-cards">
          <div class="vg-proc-card" v-for="step in processSteps" :key="step.label">
            <p class="vg-proc-label">{{ step.label }}</p>
            <div class="vg-proc-icon-box">
              <span class="vg-proc-emoji">{{ step.icon }}</span>
            </div>
          </div>
        </div>

        <div class="vg-hr-proc-copy">
          <p>
            And we don't simply leave everything at the front door.<br>
            We'll place furniture in the right rooms and reassemble agreed items so you can start settling into your new home.
          </p>
          <p class="vg-hr-proc-bold">WE DON'T JUST UNLOAD. WE HELP YOU MOVE IN.</p>
        </div>

        <div class="vg-hr-small-team">
          <h2 class="vg-hr-proc-h2">
            SMALL TEAM. <span class="vg-hr-accent">PERSONAL SERVICE.</span>
          </h2>
          <div class="vg-hr-proc-copy">
            <p>
              When someone moves your home, you should know who you're trusting with it.<br>
              With Van Gogh Removals, you're dealing with a small team that actually knows your move.<br>
              If something changes, call us. If you're worried about something, tell us. If the plan needs adjusting, we'll find the best solution together.
            </p>
            <p class="vg-hr-proc-bold">
              BIG ENOUGH TO MOVE YOUR HOME. SMALL ENOUGH TO CARE ABOUT IT.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: Cream How It Works + FAQs -->
    <section class="vg-hr-how-sec">
      <div class="vg-container">
        <h2 class="vg-hr-how-h2">HOW IT WORKS.</h2>

        <div class="vg-hr-timeline">
          <div class="vg-hr-tstep" v-for="(s, idx) in howSteps" :key="idx">
            <div class="vg-hr-ttrack">
              <span class="vg-hr-tdot"></span>
              <span class="vg-hr-tline"></span>
            </div>
            <p class="vg-hr-tnum">{{ String(idx + 1).padStart(2, '0') }}</p>
            <p class="vg-hr-ttitle">{{ s.title }}</p>
            <p class="vg-hr-tdesc">{{ s.desc }}</p>
          </div>
        </div>

        <div class="vg-faq-list vg-hr-faqs">
          <div class="vg-faq-item" v-for="(faq, idx) in faqs" :key="faq.question">
            <button
              type="button"
              class="vg-faq-trigger"
              :aria-expanded="openFaq === idx"
              @click="openFaq = openFaq === idx ? null : idx"
            >
              <span>{{ faq.question }}</span>
              <svg class="vg-faq-chevron" :class="{ open: openFaq === idx }" viewBox="0 0 24 24" fill="none">
                <path d="M6 9L12 15L18 9" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <div v-show="openFaq === idx" class="vg-faq-answer">{{ faq.answer }}</div>
          </div>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const processSteps = [
  { label: 'PACK', icon: '📦' },
  { label: 'DISMANTLE', icon: '🪛' },
  { label: 'PROTECT', icon: '🛡️' },
  { label: 'LOAD', icon: '💪' },
  { label: 'MOVE', icon: '🚚' },
  { label: 'UNLOAD', icon: '📥' },
  { label: 'REASSEMBLE', icon: '🔧' }
]

const howSteps = [
  { title: 'Tell us about your move', desc: 'Give us your addresses, moving date and basic details.' },
  { title: 'Show us what you’re moving', desc: 'Send photos, a video or an inventory.' },
  { title: 'We make the plan', desc: 'We’ll recommend the right number of movers, vans and services.' },
  { title: 'Choose your quote', desc: 'Depending on the move, we can offer hourly or fixed pricing.' },
  { title: 'Moving day', desc: 'We take care of the heavy work while you concentrate on your new home.' }
]

const faqs = [
  {
    question: "Moving Day Doesn't Always Go to Plan",
    answer: `Keys can be delayed. Lifts can be slow. Furniture sometimes doesn't fit through doors. Traffic happens.\nWe've seen it before.\nInstead of immediately saying “that's not included”, we'll first look for a solution.\nProblems happen. Our job is to help solve them.`
  },
  {
    question: 'Hourly or Fixed Price?',
    answer: `For smaller moves, an hourly rate can be a great option. If we finish sooner, you pay less.\nFor larger and long-distance moves, we can offer a fixed price, so you know the agreed cost before moving day.\nClear pricing. No unnecessary surprises.`
  },
  {
    question: 'London or Anywhere in the UK',
    answer: `Moving around London? Across the country? Hundreds of miles away?\n\nWe can help. For long-distance removals, we can also arrange loading the day before or split your move across two days when that makes more sense.\nTell us where you're going. We'll work out the best way to get you there.`
  },
  {
    question: 'Need Storage Between Homes?',
    answer: `If your moving dates don't quite match, we can move your belongings into storage and collect them again when your new home is ready.\nWe can also help you compare suitable storage options rather than tying you to one particular provider.`
  },
  {
    question: 'How Many Movers Do I Need?',
    answer: `You don't need to figure that out.\nShow us what you're moving and we'll recommend the most practical team and vehicle setup for your job.\nWe'll recommend what you need — not simply the most expensive option.`
  },
  {
    question: 'Your Belongings Travel Protected',
    answer: `Our Luton vans are equipped with transit blankets, heavy-duty straps and protective equipment to keep your belongings secure during the move.\nWe're also covered by Goods in Transit and Public Liability insurance for additional peace of mind.\nWe don't throw things into a van. We load a home.`
  }
]

const openFaq = ref(null)
</script>

<style scoped>
.vg-hr-accent { color: #f6c944; }

/* 1. Hero */
.vg-hr-hero {
  background-color: #f8f6f0;
  padding: 84px 0 88px;
}

.vg-hr-hero-grid {
  display: grid;
  grid-template-columns: 1fr 508px;
  gap: 40px;
  align-items: start;
}

.vg-hr-eyebrow {
  font-size: 17.48px;
  font-weight: 600;
  color: #f6c944;
  margin: 0 0 6px;
}

.vg-hr-h1 {
  font-size: clamp(42px, 7vw, 96.87px);
  font-weight: 900;
  line-height: 1;
  color: #0b2d4b;
  margin: 0;
}

.vg-hr-hero-img {
  width: 100%;
  max-width: 508px;
  aspect-ratio: 508 / 677;
  object-fit: cover;
}

/* 2. White Intro */
.vg-hr-intro-sec {
  background-color: #ffffff;
  padding: 53px 0 64px;
  text-align: center;
}

.vg-hr-intro-h2 {
  font-size: clamp(32px, 4.75vw, 65.7px);
  font-weight: 800;
  line-height: 1.05;
  color: #0b2d4b;
  text-transform: uppercase;
  margin: 0 0 24px;
}

.vg-hr-intro-text {
  font-size: 17.48px;
  line-height: 1.6;
  color: #123f68;
  max-width: 880px;
  margin: 0 auto 24px;
}

.vg-hr-intro-bold {
  font-size: 17.48px;
  font-weight: 700;
  color: #123f68;
  text-transform: uppercase;
  margin: 0;
}

/* 3. Navy Process */
.vg-hr-process-sec {
  background-color: #123f68;
  padding: 52px 0 68px;
  text-align: center;
}

.vg-hr-proc-h2 {
  font-size: clamp(32px, 4.75vw, 65.7px);
  font-weight: 800;
  line-height: 1.05;
  color: #f8f6f0;
  text-transform: uppercase;
  margin: 0 0 54px;
}

.vg-proc-cards {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;
  max-width: 1246px;
  margin: 0 auto 48px;
}

.vg-proc-card {
  background-color: #fff5c9;
  border-radius: 16px;
  padding: 20px 10px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.vg-proc-label {
  font-size: 19.71px;
  font-weight: 700;
  color: #123f68;
  text-transform: uppercase;
  margin: 0;
}

.vg-proc-icon-box {
  width: 78px;
  height: 78px;
  background-color: #ffffff;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.vg-proc-emoji {
  font-size: 45px;
  line-height: 1;
}

.vg-hr-proc-copy {
  font-size: 17.48px;
  line-height: 1.65;
  color: #f8f6f0;
  max-width: 1002px;
  margin: 0 auto;
}

.vg-hr-proc-copy p {
  margin: 0 0 22px;
}

.vg-hr-proc-bold {
  font-weight: 700;
  text-transform: uppercase;
}

.vg-hr-small-team {
  margin-top: 90px;
}

.vg-hr-small-team .vg-hr-proc-h2 {
  margin-bottom: 36px;
}

/* 4. Cream How It Works + FAQs */
.vg-hr-how-sec {
  background-color: #f8f6f0;
  padding: 72px 0 88px;
}

.vg-hr-how-h2 {
  font-size: clamp(32px, 4.75vw, 65.7px);
  font-weight: 900;
  line-height: 1;
  color: #0b2d4b;
  text-transform: uppercase;
  margin: 0 0 64px;
}

.vg-hr-timeline {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
  margin-bottom: 64px;
}

.vg-hr-ttrack {
  display: flex;
  align-items: center;
  margin-bottom: 18px;
}

.vg-hr-tdot {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background-color: #f6c944;
  border: 3px solid #123f68;
  flex-shrink: 0;
}

.vg-hr-tline {
  height: 1px;
  background-color: #0b2d4b;
  flex: 1;
}

.vg-hr-tnum {
  font-size: 15.33px;
  font-weight: 600;
  color: #0b2d4b;
  margin: 0 0 6px;
}

.vg-hr-ttitle {
  font-size: 19.66px;
  font-weight: 700;
  line-height: 1.5;
  color: #0b2d4b;
  margin: 0 0 18px;
}

.vg-hr-tdesc {
  font-size: 15.33px;
  line-height: 1.55;
  color: #0b2d4b;
  margin: 0;
}

@media (max-width: 1100px) {
  .vg-hr-hero-grid {
    grid-template-columns: 1fr;
  }
  .vg-proc-cards {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 820px) {
  .vg-proc-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  .vg-hr-timeline {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>
