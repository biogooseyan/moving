<template>
  <q-page class="vg-packing-page">
    <!-- Section 1: Hero + Subsections (#F8F6F0) -->
    <section class="vg-pk-main-sec">
      <div class="vg-container">
        <div class="vg-pk-hero-grid">
          <div class="vg-pk-hero-left">
            <p class="vg-pk-eyebrow">PACKING SERVICES IN LONDON</p>
            <h1 class="vg-pk-h1">
              PROFESSIONAL<br>
              PACKING<br>
              SERVICES IN<br>
              LONDON
            </h1>
            <div class="vg-pk-hero-copy">
              <p>Moving home is stressful enough without spending days packing boxes.</p>
              <p>Our professional packing service in London can cover everything from a few fragile items to your entire home.</p>
              <p>Choose full packing, part packing or fragile-item packing — we adapt the service around your move.</p>
            </div>
            <router-link to="/contact" class="vg-pk-hero-cta">
              Get A Free Quote →
            </router-link>
          </div>

          <!-- 4-Photo Collage matching live reference -->
          <div class="vg-pk-collage">
            <img
              src="https://static.wixstatic.com/media/bebf3c_af88ec2412754334a30f7f6f24f231a1~mv2.jpeg/v1/fill/w_268,h_357,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_1009.jpeg"
              alt="Packed boxes and rocking bear"
              class="vg-pk-col-img1"
            >
            <img
              src="https://static.wixstatic.com/media/bebf3c_ae7e69ff9dfb4d27ab4823032fe6402c~mv2.jpeg/v1/fill/w_339,h_452,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_2091.jpeg"
              alt="Living room packed boxes"
              class="vg-pk-col-img2"
            >
            <img
              src="https://static.wixstatic.com/media/bebf3c_a4cef350420f4dc5a2c3764228c0ab5b~mv2.jpeg/v1/fill/w_228,h_304,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_2071.jpeg"
              alt="Van loaded carefully"
              class="vg-pk-col-img3"
            >
            <img
              src="https://static.wixstatic.com/media/bebf3c_f174e0a6e7de4c8bbf2699a91116bb51~mv2.jpeg/v1/fill/w_220,h_236,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_2108.jpeg"
              alt="Boxes stacked safely"
              class="vg-pk-col-img4"
            >
          </div>
        </div>

        <!-- Detailed Packing Subsections -->
        <div class="vg-pk-details">
          <div class="vg-pk-block">
            <h2 class="vg-pk-sub-h2">Full Packing Service</h2>
            <p>Leave the packing to us.</p>
            <p>Our team can pack your entire home, including kitchenware, books, clothes, electronics and fragile belongings.</p>
            <p>We can also provide all necessary packing materials and continue with the move afterwards.</p>
            <p>One team. One move. Much less stress.</p>
          </div>

          <div class="vg-pk-block">
            <h2 class="vg-pk-sub-h2">Part Packing Service</h2>
            <p>Already packed most of your home?</p>
            <p>We can help with whatever is left — the kitchen, fragile items, pictures, electronics or simply the boxes you didn't have time to finish.</p>
            <p>You pack what you want. We take care of the rest.</p>
          </div>

          <div class="vg-pk-block">
            <h2 class="vg-pk-sub-h2">Fragile Item Packing</h2>
            <p>Some belongings need extra care.</p>
            <p>We carefully protect glassware, mirrors, pictures, TVs, electronics and sentimental items before transportation.</p>
            <p>Worried about something specific? Send us a photo and we'll work out the safest way to move it.</p>
          </div>

          <div class="vg-pk-block">
            <h2 class="vg-pk-sub-h2">Packing Materials</h2>
            <p>We can supply everything you need:</p>
            <ul class="vg-pk-materials-list">
              <li>Moving boxes</li>
              <li>Wardrobe boxes</li>
              <li>Packing paper &amp; bubble wrap</li>
              <li>Tape &amp; stretch wrap</li>
              <li>Mattress covers</li>
              <li>Furniture protection</li>
            </ul>
            <p>Our vans also carry transit blankets and heavy-duty straps to keep your belongings protected in transit.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Navy All In One -->
    <section class="vg-pk-navy-sec">
      <div class="vg-container">
        <h2 class="vg-pk-navy-h2">
          PACKING &amp; MOVING — <span class="vg-pk-accent">ALL IN ONE</span>
        </h2>

        <div class="vg-proc-cards">
          <div class="vg-proc-card" v-for="step in processSteps" :key="step.label">
            <p class="vg-proc-label">{{ step.label }}</p>
            <div class="vg-proc-icon-box">
              <span class="vg-proc-emoji">{{ step.icon }}</span>
            </div>
          </div>
        </div>

        <div class="vg-pk-navy-copy">
          <p>
            From the first box to the last piece of furniture, one team can take care of your entire move.<br>
            No need to organise separate packing and removal services.
          </p>
          <p class="vg-pk-navy-bold">ONE TEAM. ONE MOVE. ONE LESS THING TO WORRY ABOUT.</p>
        </div>
      </div>
    </section>

    <!-- Section 3: How It Works (#F8F6F0) -->
    <section class="vg-pk-how-sec">
      <div class="vg-container">
        <h2 class="vg-pk-how-h2">HOW IT WORKS.</h2>

        <div class="vg-pk-timeline">
          <div class="vg-pk-tstep" v-for="(s, idx) in howSteps" :key="idx">
            <div class="vg-pk-ttrack">
              <span class="vg-pk-tdot"></span>
              <span class="vg-pk-tline"></span>
            </div>
            <p class="vg-pk-tnum">{{ String(idx + 1).padStart(2, '0') }}</p>
            <p class="vg-pk-ttitle">{{ s.title }}</p>
            <p class="vg-pk-tdesc">{{ s.desc }}</p>
          </div>
        </div>

        <p class="vg-pk-how-footer">
          YOU FOCUS ON YOUR NEW HOME. WE'LL TAKE CARE OF GETTING YOU THERE.
        </p>
      </div>
    </section>

    <!-- Section 4: Cost (#F3F8F0) -->
    <section class="vg-pk-cost-sec">
      <div class="vg-container vg-pk-cost-inner">
        <h2 class="vg-pk-cost-h2">HOW MUCH DOES A PACKING SERVICE COST IN LONDON?</h2>
        <p class="vg-pk-cost-text">
          Every move is different, so we price our packing service around the size of your home, the amount of belongings and the level of help you need.<br>
          Send us a few photos or a short video and we'll provide a clear quote before the work begins.
        </p>
        <router-link to="/contact" class="vg-pill-btn vg-pill-navy vg-pk-cost-btn">
          Get A Free Packing Quote →
        </router-link>
      </div>
    </section>

    <!-- Section 5: FAQs - Packing Services (#F8F6F0) -->
    <section class="vg-pk-faq-sec">
      <div class="vg-container">
        <h2 class="vg-pk-faq-h2">FAQs - Packing Services</h2>
        <div class="vg-faq-list">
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

    <!-- Section 6: Pale Yellow Bottom CTA (#FFF5C9) -->
    <section class="vg-pk-bottom-sec">
      <div class="vg-container vg-pk-bottom-inner">
        <h2 class="vg-pk-bottom-h2">READY TO MAKE PACKING SOMEONE ELSE'S PROBLEM?</h2>
        <p class="vg-pk-bottom-text">
          Tell us about your move and we'll help you decide how much — or how little — packing help you actually need.<br>
          No complicated packages. No pressure.<br>
          Just tell us what you're moving and <strong>we'll find the best way to help.</strong>
        </p>
        <router-link to="/contact" class="vg-pill-btn vg-pill-white vg-pk-bottom-btn">
          Get A Free Packing &amp; Moving Quote →
        </router-link>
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
  { title: 'Tell us about your move', desc: 'Send your addresses, date and property details.' },
  { title: 'Show us what you’re moving', desc: 'Send photos, a video or an inventory.' },
  { title: 'We make the plan', desc: 'Full packing, part packing or fragile items only.' },
  { title: 'Choose your quote', desc: 'We pack, protect and prepare everything for moving day.' },
  { title: 'Moving day', desc: 'Loading, transport, unloading and furniture reassembly if required.' }
]

const faqs = [
  {
    question: 'Is a professional packing service worth it?',
    answer: `If you're short on time, have a large home or simply don't want to spend days packing boxes, it can make a huge difference.\nProfessional packing also means you have people who pack and move belongings every day handling the job.\nFor many customers, the biggest benefit isn't simply packing — it's getting their time back before moving day.`
  },
  {
    question: 'When should you pack my home?',
    answer: `For larger moves, we normally recommend packing before moving day. Depending on the size of the property, this may be the day before or spread over more than one day.\nFor smaller moves, packing and moving may sometimes be completed on the same day.\nWe'll recommend the best option after seeing how much you have.`
  },
  {
    question: 'Do I need to be home while you pack?',
    answer: `Not necessarily.\nOnce we've discussed what should be packed and any special instructions, you don't need to supervise every box.\nIf you'd prefer to stay, that's absolutely fine too.`
  },
  {
    question: 'Can I pack some things myself?',
    answer: `Absolutely.\nOur service is flexible. You can pack most of your belongings yourself and leave the difficult, fragile or time-consuming items to us.`
  },
  {
    question: 'Can you provide all the boxes?',
    answer: `Yes. We can provide moving boxes and other packing materials required for your move.`
  },
  {
    question: 'Can you pack and move us as well?',
    answer: `Yes — and this is one of our main services.\nWe can provide a complete packing and removals service in London, including packing, furniture dismantling, loading, transportation, unloading and furniture reassembly.`
  }
]

const openFaq = ref(null)
</script>

<style scoped>
.vg-pk-accent { color: #f6c944; }

/* 1. Main Cream Section */
.vg-pk-main-sec {
  background-color: #f8f6f0;
  padding: 60px 0 90px;
}

.vg-pk-hero-grid {
  display: grid;
  grid-template-columns: 1fr 612px;
  gap: 32px;
  align-items: start;
}

.vg-pk-eyebrow {
  font-size: 17.48px;
  font-weight: 600;
  color: #f6c944;
  margin: 24px 0 6px;
}

.vg-pk-h1 {
  font-size: clamp(42px, 7vw, 96.87px);
  font-weight: 900;
  line-height: 1;
  color: #0b2d4b;
  text-transform: uppercase;
  margin: 0 0 28px;
}

.vg-pk-hero-copy {
  font-size: 17.48px;
  line-height: 1.6;
  color: #0b2d4b;
  margin-bottom: 32px;
}

.vg-pk-hero-copy p {
  margin: 0 0 6px;
}

.vg-pk-hero-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #f6c944;
  color: #17324a;
  border: 1px solid #123f68;
  border-radius: 43.8px;
  padding: 16px 32px;
  font-size: 19.71px;
  font-weight: 800;
  text-decoration: none;
}

.vg-pk-collage {
  position: relative;
  height: 860px;
}

.vg-pk-col-img1 {
  position: absolute;
  top: 147px;
  left: 0;
  width: 268px;
  height: 357px;
  object-fit: cover;
  z-index: 2;
}

.vg-pk-col-img2 {
  position: absolute;
  top: 0;
  right: 5px;
  width: 339px;
  height: 452px;
  object-fit: cover;
}

.vg-pk-col-img3 {
  position: absolute;
  top: 443px;
  left: 268px;
  width: 228px;
  height: 304px;
  object-fit: cover;
}

.vg-pk-col-img4 {
  position: absolute;
  top: 649px;
  right: 0;
  width: 220px;
  height: 236px;
  object-fit: cover;
  z-index: 3;
}

.vg-pk-details {
  margin-top: 60px;
  padding-left: 35px;
  display: flex;
  flex-direction: column;
  gap: 56px;
  max-width: 1091px;
}

.vg-pk-sub-h2 {
  font-size: clamp(30px, 4.75vw, 65.7px);
  font-weight: 700;
  line-height: 1.08;
  color: #0b2d4b;
  margin: 0 0 22px;
}

.vg-pk-block p {
  font-size: 17.48px;
  line-height: 1.6;
  color: #0b2d4b;
  margin: 0 0 8px;
}

.vg-pk-materials-list {
  margin: 12px 0 18px;
  padding-left: 24px;
  font-size: 17.48px;
  line-height: 1.65;
  color: #0b2d4b;
}

/* 2. Navy All In One */
.vg-pk-navy-sec {
  background-color: #123f68;
  padding: 52px 0 64px;
  text-align: center;
}

.vg-pk-navy-h2 {
  font-size: clamp(32px, 4.75vw, 65.7px);
  font-weight: 700;
  line-height: 1.05;
  color: #f8f6f0;
  text-transform: uppercase;
  margin: 0 0 48px;
}

.vg-proc-cards {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;
  max-width: 1246px;
  margin: 0 auto 40px;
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

.vg-pk-navy-copy {
  font-size: 17.48px;
  line-height: 1.65;
  color: #f8f6f0;
}

.vg-pk-navy-copy p {
  margin: 0 0 18px;
}

.vg-pk-navy-bold {
  font-weight: 700;
  text-transform: uppercase;
}

/* 3. How It Works */
.vg-pk-how-sec {
  background-color: #f8f6f0;
  padding: 64px 0 72px;
}

.vg-pk-how-h2 {
  font-size: clamp(32px, 4.75vw, 65.7px);
  font-weight: 900;
  line-height: 1;
  color: #0b2d4b;
  text-transform: uppercase;
  margin: 0 0 58px;
}

.vg-pk-timeline {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
  margin-bottom: 48px;
}

.vg-pk-ttrack {
  display: flex;
  align-items: center;
  margin-bottom: 18px;
}

.vg-pk-tdot {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background-color: #f6c944;
  border: 3px solid #123f68;
  flex-shrink: 0;
}

.vg-pk-tline {
  height: 1px;
  background-color: #0b2d4b;
  flex: 1;
}

.vg-pk-tnum {
  font-size: 15.33px;
  font-weight: 600;
  color: #0b2d4b;
  margin: 0 0 6px;
}

.vg-pk-ttitle {
  font-size: 19.66px;
  font-weight: 700;
  line-height: 1.5;
  color: #0b2d4b;
  margin: 0 0 18px;
}

.vg-pk-tdesc {
  font-size: 15.33px;
  line-height: 1.55;
  color: #0b2d4b;
  margin: 0;
}

.vg-pk-how-footer {
  text-align: center;
  font-size: 17.52px;
  font-weight: 700;
  color: #0b2d4b;
  text-transform: uppercase;
  margin: 0;
}

/* 4. Cost */
.vg-pk-cost-sec {
  background-color: #f3f8f0;
  padding: 52px 0 64px;
  text-align: center;
}

.vg-pk-cost-h2 {
  font-size: clamp(32px, 4.75vw, 65.7px);
  font-weight: 900;
  line-height: 1.05;
  color: #0b2d4b;
  text-transform: uppercase;
  max-width: 1002px;
  margin: 0 auto 22px;
}

.vg-pk-cost-text {
  font-size: 17.48px;
  line-height: 1.65;
  color: #0b2d4b;
  max-width: 784px;
  margin: 0 auto 36px;
}

.vg-pk-cost-btn {
  padding: 18px 34px;
}

/* 5. FAQs */
.vg-pk-faq-sec {
  background-color: #f8f6f0;
  padding: 40px 0 64px;
}

.vg-pk-faq-h2 {
  font-size: 32px;
  font-weight: 700;
  color: #0b2d4b;
  max-width: 1237px;
  margin: 0 auto 32px;
}

/* 6. Pale Yellow Bottom */
.vg-pk-bottom-sec {
  background-color: #fff5c9;
  padding: 72px 0 76px;
  text-align: center;
}

.vg-pk-bottom-h2 {
  font-size: clamp(32px, 4.75vw, 65.7px);
  font-weight: 900;
  line-height: 1.05;
  color: #0b2d4b;
  text-transform: uppercase;
  max-width: 1002px;
  margin: 0 auto 22px;
}

.vg-pk-bottom-text {
  font-size: 17.48px;
  line-height: 1.65;
  color: #0b2d4b;
  max-width: 784px;
  margin: 0 auto 38px;
}

.vg-pk-bottom-btn {
  padding: 18px 34px;
  border-color: #17324a;
  color: #17324a;
}

@media (max-width: 1120px) {
  .vg-pk-hero-grid {
    grid-template-columns: 1fr;
  }
  .vg-pk-collage {
    height: auto;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  .vg-pk-col-img1,
  .vg-pk-col-img2,
  .vg-pk-col-img3,
  .vg-pk-col-img4 {
    position: static;
    width: 100%;
    height: 260px;
  }
  .vg-pk-details {
    padding-left: 0;
  }
  .vg-proc-cards {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 820px) {
  .vg-proc-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  .vg-pk-timeline {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>
