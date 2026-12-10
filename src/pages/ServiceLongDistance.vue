<template>
  <q-page class="vg-ld-page">
    <!-- Section 1: Hero (#FFF5C9) -->
    <section class="vg-ld-hero">
      <div class="vg-container vg-ld-hero-grid">
        <div>
          <p class="vg-ld-eyebrow">LONG-DISTANCE &amp; UK REMOVALS</p>
          <h1 class="vg-ld-h1">
            MOVING<br>
            FURTHER<br>
            AWAY? WE<br>
            CAN HELP
          </h1>

          <div class="vg-ld-hero-copy">
            <p>
              We provide <strong>long-distance removal services across the UK</strong>, with each move planned individually around your route, belongings and schedule.
            </p>
            <p>
              From careful loading and secure transportation to unloading and furniture reassembly at your new home, our team can manage the whole journey. Packing services and packing materials can also be added if required.
            </p>
            <p>
              For longer moves, we plan the timing and logistics in advance to make the journey as smooth and efficient as possible.
            </p>
            <p class="vg-ld-hero-bold">
              A LONG JOURNEY DOESN'T HAVE TO MEAN A STRESSFUL MOVE.
            </p>
          </div>
        </div>

        <div class="vg-ld-map-wrap">
          <img
            src="https://static.wixstatic.com/media/67bf4e_29d77820c225401c9700a35c75376020~mv2.png/v1/fill/w_539,h_808,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/ChatGPT%20Image%20Sep%2011%2C%202026%2C%2002_17_09%20PM_edited.png"
            alt="UK long distance routes map"
            class="vg-ld-map-img"
          >
        </div>
      </div>
    </section>

    <!-- Section 2: Why VAN GOgh Removals (#123F68) -->
    <section class="vg-ld-why-sec">
      <div class="vg-container vg-ld-why-grid">
        <div>
          <p class="vg-eyebrow vg-ld-why-eyebrow">WHY VAN GOGH REMOVALS</p>
          <h2 class="vg-ld-why-h2">
            Small Enough To Care<br>
            Ready For The Whole Move
          </h2>
        </div>

        <div class="vg-ld-why-list">
          <div class="vg-ld-why-row" v-for="item in whyItems" :key="item.title">
            <h3 class="vg-ld-why-title">{{ item.title }}</h3>
            <p class="vg-ld-why-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Real Moves (#FFF5C9) -->
    <section class="vg-ld-moves-sec">
      <div class="vg-container">
        <h2 class="vg-ld-moves-h2">REAL MOVES. REAL PEOPLE.</h2>

        <div class="vg-ld-moves-grid">
          <div class="vg-ld-move-card" v-for="m in recentMoves" :key="m.route">
            <img :src="m.image" :alt="m.route" class="vg-ld-move-img">
            <div class="vg-ld-move-caption">
              <p class="vg-ld-move-route">{{ m.route }}</p>
              <p class="vg-ld-move-meta">{{ m.meta }}</p>
            </div>
          </div>
        </div>

        <div class="vg-ld-moves-cta">
          <router-link to="/gallery" class="vg-pill-btn vg-pill-white vg-ld-moves-btn">
            See Our Recent Move →
          </router-link>
        </div>
      </div>
    </section>

    <!-- Section 4: Cost (#F8F6F0) -->
    <section class="vg-ld-cost-sec">
      <div class="vg-container">
        <p class="vg-ld-cost-eyebrow">HOW MUCH DOES A HOUSE MOVE COST?</p>
        <h2 class="vg-ld-cost-h2">
          EVERY MOVE IS<br>
          DIFFERENT.
        </h2>
        <div class="vg-ld-cost-copy">
          <p>
            The price depends on the amount you're moving, distance, access, number of movers, packing and any additional services.
          </p>
          <p>
            Send us <strong>photos, a video or an inventory</strong> and we'll give you a clear quotation.
          </p>
        </div>
        <router-link to="/contact" class="vg-ld-cost-btn">
          Get My Free Quote →
        </router-link>
      </div>
    </section>

    <!-- Section 5: Bottom Navy Banner (#123F68) -->
    <section class="vg-ld-bottom-sec">
      <div class="vg-container vg-ld-bottom-inner">
        <h2 class="vg-ld-bottom-h2">
          ONE LESS THING TO WORRY<br>
          ABOUT
        </h2>
        <p class="vg-ld-bottom-sub">
          Moving home may never be completely stress-free.<br>
          But the actual move?
        </p>

        <div class="vg-ld-bottom-lower">
          <h3 class="vg-ld-leave-h3">Leave that part to us.</h3>
          <p class="vg-ld-bottom-desc">
            Tell us where you're going, show us what you're taking and we'll build the moving service around you.
          </p>
          <p class="vg-ld-bottom-bold">
            SMALL TEAM. BIG PLANS. PERSONAL SERVICE.
          </p>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup>
const whyItems = [
  {
    title: 'Personal service',
    desc: "We're a small team, which means your move matters to us personally. You're not simply another booking number."
  },
  {
    title: 'Flexible around you',
    desc: "Full packing? One room? Just the kitchen? Packing plus moving? Tell us what you need and we'll build the service around you."
  },
  {
    title: 'One team from start to finish',
    desc: "We can pack, dismantle, load, transport, unload and reassemble — so you don't have to organise different companies."
  },
  {
    title: 'Your belongings are treated with care',
    desc: 'We handle your possessions the way we would want someone to handle our own.'
  },
  {
    title: 'Fully insured',
    desc: 'Your move is supported by our Goods in Transit and Public Liability insurance for extra peace of mind. And, fingers crossed, we’ve never had to use it yet!'
  },
  {
    title: 'Stress-free is more than our slogan',
    desc: 'We know moving can be exhausting. Our job is to take as much work and worry off your shoulders as we can.'
  }
]

const recentMoves = [
  {
    route: 'LONDON → CAMBRIDGE',
    meta: '3-bedroom house • Full packing • 2 vans • 3 movers',
    image: 'https://static.wixstatic.com/media/bebf3c_af88ec2412754334a30f7f6f24f231a1~mv2.jpeg/v1/fill/w_427,h_502,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_1009.jpeg'
  },
  {
    route: 'HOME → STORAGE → NEW HOME',
    meta: 'Packing • Storage • Final delivery',
    image: 'https://static.wixstatic.com/media/67bf4e_980b8646ea4d4a4fad4b2994062dda58~mv2.jpeg/v1/fill/w_427,h_500,fp_0.50_0.55,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_1026.jpeg'
  },
  {
    route: 'LONDON → SCOTLAND',
    meta: 'Long-distance • Two-day move',
    image: 'https://static.wixstatic.com/media/67bf4e_1dc56e250d6f40ec8369c5bbbb140281~mv2.jpeg/v1/fill/w_427,h_500,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_2108.jpeg'
  }
]
</script>

<style scoped>
/* 1. Hero */
.vg-ld-hero {
  background-color: #fff5c9;
  padding: 58px 0 60px;
}

.vg-ld-hero-grid {
  display: grid;
  grid-template-columns: 1fr 539px;
  gap: 32px;
  align-items: start;
}

.vg-ld-eyebrow {
  font-size: 17.48px;
  font-weight: 800;
  color: #123f68;
  text-transform: uppercase;
  margin: 24px 0 6px;
}

.vg-ld-h1 {
  font-size: clamp(42px, 7vw, 96.87px);
  font-weight: 900;
  line-height: 1;
  color: #123f68;
  text-transform: uppercase;
  margin: 0 0 36px;
}

.vg-ld-hero-copy {
  font-size: 17.48px;
  line-height: 1.6;
  color: #123f68;
  max-width: 720px;
}

.vg-ld-hero-copy p {
  margin: 0 0 18px;
}

.vg-ld-hero-bold {
  font-weight: 600;
  text-transform: uppercase;
  margin-top: 28px !important;
}

.vg-ld-map-img {
  width: 100%;
  max-width: 539px;
  aspect-ratio: 539 / 808;
  object-fit: contain;
}

/* 2. Why */
.vg-ld-why-sec {
  background-color: #123f68;
  padding: 76px 0 88px;
}

.vg-ld-why-grid {
  display: grid;
  grid-template-columns: 475px 1fr;
  gap: 90px;
  align-items: start;
}

.vg-ld-why-eyebrow {
  color: #f8f6f0;
  margin-bottom: 8px;
}

.vg-ld-why-h2 {
  font-size: clamp(32px, 4.75vw, 65.7px);
  font-weight: 900;
  line-height: 1.05;
  color: #f8f6f0;
  text-transform: capitalize;
  margin: 0;
}

.vg-ld-why-list {
  border-top: 1px solid rgba(255, 255, 255, 0.25);
}

.vg-ld-why-row {
  padding: 20px 0 22px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.25);
}

.vg-ld-why-title {
  font-size: 24.09px;
  font-weight: 800;
  line-height: 1.4;
  color: #f8f6f0;
  margin: 0 0 4px;
}

.vg-ld-why-desc {
  font-size: 17.52px;
  line-height: 1.6;
  color: #f8f6f0;
  margin: 0;
}

/* 3. Real Moves */
.vg-ld-moves-sec {
  background-color: #fff5c9;
  padding: 53px 0 64px;
}

.vg-ld-moves-h2 {
  text-align: center;
  font-size: clamp(32px, 4.75vw, 65.7px);
  font-weight: 900;
  line-height: 1.05;
  color: #0b2d4b;
  margin: 0 0 48px;
}

.vg-ld-moves-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.vg-ld-move-card {
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  background-color: #123f68;
}

.vg-ld-move-img {
  width: 100%;
  height: 500px;
  object-fit: cover;
  display: block;
}

.vg-ld-move-caption {
  padding: 18px 20px;
  background-color: #123f68;
  color: #f8f6f0;
}

.vg-ld-move-route {
  font-size: 17.52px;
  font-weight: 600;
  text-transform: uppercase;
  margin: 0 0 4px;
}

.vg-ld-move-meta {
  font-size: 17.52px;
  margin: 0;
}

.vg-ld-moves-cta {
  display: flex;
  justify-content: center;
  margin-top: 48px;
}

.vg-ld-moves-btn {
  padding: 18px 34px;
  border-color: #123f68;
  color: #123f68;
}

/* 4. Cost */
.vg-ld-cost-sec {
  background-color: #f8f6f0;
  padding: 60px 0 72px;
}

.vg-ld-cost-eyebrow {
  font-size: 17.48px;
  font-weight: 800;
  color: #123f68;
  text-transform: uppercase;
  margin: 0 0 8px;
}

.vg-ld-cost-h2 {
  font-size: clamp(42px, 7vw, 96.87px);
  font-weight: 900;
  line-height: 1;
  color: #123f68;
  text-transform: uppercase;
  margin: 0 0 32px;
}

.vg-ld-cost-copy {
  font-size: 17.48px;
  line-height: 1.6;
  color: #123f68;
  max-width: 774px;
  margin-bottom: 36px;
}

.vg-ld-cost-copy p {
  margin: 0 0 12px;
}

.vg-ld-cost-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #123f68;
  color: #f6c944;
  border: 1px solid #f6c944;
  border-radius: 43.8px;
  padding: 18px 34px;
  font-size: 19.71px;
  font-weight: 800;
  text-decoration: none;
}

/* 5. Bottom Navy */
.vg-ld-bottom-sec {
  background-color: #123f68;
  padding: 58px 0 84px;
  color: #f8f6f0;
}

.vg-ld-bottom-inner {
  text-align: center;
}

.vg-ld-bottom-h2 {
  font-size: clamp(42px, 7vw, 96.87px);
  font-weight: 900;
  line-height: 1;
  color: #f8f6f0;
  text-transform: uppercase;
  margin: 0 0 28px;
}

.vg-ld-bottom-sub {
  font-size: 17.48px;
  line-height: 1.6;
  color: #f8f6f0;
  margin: 0 0 64px;
}

.vg-ld-bottom-lower {
  max-width: 795px;
  margin: 0 auto;
  text-align: left;
}

.vg-ld-leave-h3 {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(32px, 4.75vw, 65.7px);
  font-weight: 800;
  line-height: 1.1;
  color: #f6c944;
  margin: 0 0 22px;
}

.vg-ld-bottom-desc {
  font-size: 17.48px;
  line-height: 1.6;
  max-width: 478px;
  margin: 0 0 24px;
}

.vg-ld-bottom-bold {
  font-size: 17.48px;
  font-weight: 700;
  text-transform: uppercase;
  margin: 0;
}

@media (max-width: 1100px) {
  .vg-ld-hero-grid,
  .vg-ld-why-grid {
    grid-template-columns: 1fr;
    gap: 36px;
  }
  .vg-ld-moves-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>
