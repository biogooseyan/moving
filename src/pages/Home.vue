<template>
  <q-page>
    <section class="hero text-center">
      <h1>The Art of a Stress-Free Move</h1>
      <p class="text-h6">London & UK Removals</p>
      <p>Personal removals from a small family-run team.</p>
      <q-btn color="accent" text-color="black" to="/contact" label="Get a free quote" class="q-mr-sm" />
      <q-btn outline color="white" label="Call us" />
    </section>
    <div class="q-pa-lg">
      <h2 class="text-center">What do you need help with?</h2>
      <div class="row q-col-gutter-md justify-center">
        <div v-for="s in services" :key="s.title" class="col-12 col-sm-6 col-md-3">
          <q-card class="card-art">
            <q-card-section>
              <div class="text-h5">{{ s.icon }} {{ s.title }}</div>
              <p>{{ s.desc }}</p>
              <q-btn flat color="primary" :to="s.link" label="Explore →" />
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>
<script setup>
const services = [
  { icon: '🏠', title: 'House Removals', desc: 'Complete moving service.', link: '/services' },
  { icon: '📦', title: 'Packing Services', desc: 'Full, part or fragile packing.', link: '/services' },
  { icon: '🚚', title: 'Man & Van', desc: 'Flexible help for smaller moves.', link: '/services' },
  { icon: '🗺️', title: 'Long Distance', desc: 'Removals across the UK.', link: '/services' }
]
</script>
