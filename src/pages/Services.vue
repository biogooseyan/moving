<template>
  <q-page class="vg-services-page">
    <section class="vg-srv-hero">
      <div class="vg-container">
        <div class="vg-srv-header">
          <p class="vg-eyebrow vg-srv-eyebrow">SERVICES</p>
          <h1 class="vg-srv-h1">
            YOUR MOVE<br>
            <span class="vg-srv-accent">YOUR WAY</span>
          </h1>
          <p class="vg-srv-sub">
            From one van and a few items to full packing and a complete house move, tell us what you need and we’ll build the service around you.
          </p>
        </div>

        <div class="vg-srv-grid">
          <div class="vg-srv-card" v-for="srv in services" :key="srv.id">
            <div class="vg-srv-badge">
              <span class="vg-srv-emoji">{{ srv.icon }}</span>
            </div>
            <h3 class="vg-srv-title">{{ srv.title }}</h3>
            <p class="vg-srv-desc">{{ srv.desc }}</p>
            <router-link :to="srv.link" class="vg-srv-btn">
              View Service →
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup>
const services = [
  {
    id: 'house-removals',
    icon: '🏠',
    title: 'House Removals',
    desc: 'Listen. Plan. Adapt. Take care. From packing and dismantling to loading, transport, unloading and reassembly.',
    link: '/services/house-removals'
  },
  {
    id: 'packing-services',
    icon: '📦',
    title: 'Packing Services',
    desc: 'Full packing, part packing or fragile items only. We can supply boxes, paper, bubble wrap, tape and protection.',
    link: '/services/packing-services'
  },
  {
    id: 'man-van',
    icon: '🚚',
    title: 'Man & Van / Small Moves',
    desc: 'One or two professional movers with a fully equipped Luton van for smaller moves, deliveries and collections.',
    link: '/services/man-van'
  },
  {
    id: 'long-distance',
    icon: '🗺️',
    title: 'Long-Distance & UK Removals',
    desc: 'One or two professional movers with a fully equipped Luton van for smaller moves, deliveries and collections.',
    link: '/services/long-distance'
  }
]
</script>

<style scoped>
.vg-srv-hero {
  background-color: #123f68;
  min-height: 1352px;
  padding: 66px 0 96px;
}

.vg-srv-header {
  text-align: center;
  margin-bottom: 58px;
}

.vg-srv-eyebrow {
  color: #f6c944;
  font-size: 17.52px;
  font-weight: 700;
  margin-bottom: 10px;
}

.vg-srv-h1 {
  font-family: 'Inter', sans-serif;
  font-size: clamp(36px, 5.53vw, 76.45px);
  font-weight: 900;
  line-height: 1.12;
  color: #f8f6f0;
  margin: 0 0 18px;
}

.vg-srv-accent {
  color: #f6c944;
}

.vg-srv-sub {
  font-size: 19.66px;
  line-height: 1.55;
  color: #f8f6f0;
  max-width: 655px;
  margin: 0 auto;
}

.vg-srv-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px 36px;
  max-width: 1210px;
  margin: 0 auto;
}

.vg-srv-card {
  background-color: #ffffff;
  border-radius: 22px;
  padding: 36px 46px 40px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: 344px;
}

.vg-srv-badge {
  width: 76px;
  height: 76px;
  background-color: #fff5c9;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.vg-srv-emoji {
  font-size: 30.34px;
  line-height: 1;
}

.vg-srv-title {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(26px, 3vw, 41.5px);
  font-weight: 800;
  line-height: 1.15;
  color: #123f68;
  margin: 22px 0 16px;
}

.vg-srv-desc {
  font-size: 15.29px;
  line-height: 1.6;
  color: #17324a;
  margin: 0 0 28px;
  max-width: 452px;
  flex: 1;
}

.vg-srv-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #123f68;
  color: #ffffff;
  border: 1px solid #f6c944;
  border-radius: 43.8px;
  padding: 13px 28px;
  font-size: 15.33px;
  font-weight: 800;
  text-decoration: none;
  transition: transform 0.15s ease;
}

.vg-srv-btn:hover {
  transform: translateY(-1px);
}

@media (max-width: 860px) {
  .vg-srv-grid {
    grid-template-columns: 1fr;
  }
  .vg-srv-card {
    padding: 28px 24px;
  }
}
</style>
