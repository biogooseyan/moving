<template>
  <q-page class="vg-reviews-page">
    <!-- Section 1: Hero -->
    <section class="vg-rev-hero">
      <div class="vg-container">
        <p class="vg-eyebrow vg-rev-eyebrow">REVIEWS</p>
        <h1 class="vg-rev-h1">
          REAL MOVES<br>
          REAL PEOPLE
        </h1>
      </div>
      <div class="vg-rev-hero-accent" aria-hidden="true"></div>
    </section>

    <!-- Section 2: Testimonials Grid -->
    <section class="vg-rev-grid-sec">
      <div class="vg-container">
        <div class="vg-rev-header">
          <p class="vg-eyebrow vg-rev-header-eyebrow">LONDON &amp; UK REMOVALS</p>
          <h2 class="vg-rev-h2">TRUST BUILT MOVE BY MOVE.</h2>
        </div>

        <div class="vg-rev-top-grid">
          <div class="vg-rev-card" v-for="item in topReviews" :key="item.name">
            <p class="vg-rev-name">{{ item.name }}</p>
            <p class="vg-rev-stars">★★★★★</p>
            <p class="vg-rev-text">{{ item.text }}</p>
          </div>
        </div>

        <div class="vg-rev-bottom-grid">
          <div class="vg-rev-card" v-for="item in bottomReviews" :key="item.name">
            <p class="vg-rev-name">{{ item.name }}</p>
            <p class="vg-rev-stars">★★★★★</p>
            <p class="vg-rev-text">{{ item.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Bottom CTA -->
    <section class="vg-rev-cta-sec">
      <div class="vg-container vg-rev-cta-inner">
        <p class="vg-eyebrow vg-rev-cta-eyebrow">PLANNING YOUR MOVE?</p>
        <h2 class="vg-rev-cta-h2">SEE WHAT PERSONAL SERVICE FEELS LIKE</h2>
        <router-link to="/contact" class="vg-pill-btn vg-pill-navy vg-rev-cta-btn">
          Get a free quote →
        </router-link>
      </div>
    </section>
  </q-page>
</template>

<script setup>
const topReviews = [
  {
    name: 'Tim F.',
    text: 'Ivan and his colleague were spot on. Very hardworking and I would highly recommend his services. He is a gentleman and I will be using him in the future. Thanks again...'
  },
  {
    name: 'Hannah T.',
    text: 'Ivan and his team were briliant despite athe weather. They really looked after my stuff and got it done very quickly. Would recommend'
  },
  {
    name: 'Thomas J.',
    text: 'Ivan was absolutely fantastic. He worked tirelessly to help us move into our new flat and made the whole process feel less stressful than it would have otherwise.'
  },
  {
    name: 'Will G.',
    text: "Ivan and his team were great. they worked quickly and very carefully, by far the best removal team I've ever used."
  },
  {
    name: 'Jessica L.',
    text: 'Really great service, very professional and efficient. will definitely use them again.'
  },
  {
    name: 'Lydia Grace M.',
    text: 'Excelent service, Would use agin. Highly recommend.'
  }
]

const bottomReviews = [
  {
    name: 'Oluwatosin A.',
    text: "Ivan and his team were so helpful and very efficient. Even when things were not so easy to do. he went out of his way to fix things. Even going to B&Q to get the necessary screws to mount my tv. He disassembled and assembled the beds so quickly. I was pleasantly surprised. He help with my house move, replaced the toilet seat. He's a very nice guy, I would definitely recommend and **** be my first point of call for any moving or handy man work!"
  },
  {
    name: 'Sue R.',
    text: "Ivan's communication and service standard was excellent. He was flexible in accommodating changes to the itinerary and endlessly patient in respondingto my messages at all hours in the run-up to our move. Everything ran very smoothly on the day and I would thoroughly recommend using Ivan for your next removal task."
  }
]
</script>

<style scoped>
/* 1. Hero */
.vg-rev-hero {
  position: relative;
  background-color: #f8f6f0;
  min-height: 720px;
  padding: 82px 0 110px;
  overflow: hidden;
}

.vg-rev-eyebrow {
  color: #0b2d4b;
  font-weight: 800;
  margin-bottom: 4px;
}

.vg-rev-h1 {
  font-size: clamp(48px, 9.5vw, 131.34px);
  font-weight: 900;
  line-height: 1;
  color: #0b2d4b;
  text-transform: uppercase;
  margin: 0;
  position: relative;
  z-index: 1;
}

.vg-rev-hero-accent {
  position: absolute;
  bottom: -140px;
  right: -120px;
  width: 90%;
  height: 220px;
  background-color: #fff5c9;
  transform: rotate(-5.5deg);
  pointer-events: none;
}

/* 2. Testimonials */
.vg-rev-grid-sec {
  background-color: #123f68;
  padding: 72px 0 92px;
}

.vg-rev-header {
  text-align: center;
  margin-bottom: 64px;
}

.vg-rev-header-eyebrow {
  color: #f6c944;
  font-weight: 800;
  margin-bottom: 10px;
}

.vg-rev-h2 {
  font-size: clamp(32px, 4.75vw, 65.7px);
  font-weight: 900;
  line-height: 1.05;
  color: #f8f6f0;
  text-transform: uppercase;
  margin: 0;
}

.vg-rev-top-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px 34px;
  margin-bottom: 34px;
}

.vg-rev-bottom-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 34px;
}

.vg-rev-card {
  background-color: #ffffff;
  border: 2px solid #f6c944;
  border-radius: 22px;
  padding: 28px 30px;
}

.vg-rev-name {
  font-size: 19.66px;
  font-weight: 700;
  color: #17324a;
  margin: 0 0 6px;
}

.vg-rev-stars {
  font-size: 19.71px;
  color: #f6c944;
  margin: 0 0 10px;
  letter-spacing: 2px;
}

.vg-rev-text {
  font-size: 17.52px;
  line-height: 1.55;
  color: #17324a;
  margin: 0;
}

/* 3. Bottom CTA */
.vg-rev-cta-sec {
  background-color: #f3f8f0;
  padding: 90px 0 96px;
}

.vg-rev-cta-inner {
  text-align: center;
}

.vg-rev-cta-eyebrow {
  color: #0b2d4b;
  font-weight: 800;
  margin-bottom: 8px;
}

.vg-rev-cta-h2 {
  font-size: clamp(32px, 4.75vw, 65.7px);
  font-weight: 900;
  line-height: 1.05;
  color: #0b2d4b;
  text-transform: uppercase;
  max-width: 1019px;
  margin: 0 auto 38px;
}

.vg-rev-cta-btn {
  min-width: 226px;
  height: 76px;
}

@media (max-width: 960px) {
  .vg-rev-top-grid,
  .vg-rev-bottom-grid {
    grid-template-columns: 1fr;
  }
  .vg-rev-hero {
    min-height: 420px;
  }
}
</style>
