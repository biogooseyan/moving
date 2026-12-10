<template>
  <q-page class="vg-policies-page">
    <section class="vg-pol-sec">
      <div class="vg-container">
        <div class="vg-pol-header">
          <p class="vg-eyebrow vg-pol-eyebrow">POLICIES</p>
          <h1 class="vg-pol-h1">
            CLEAR INFORMATION.<br>
            <span class="vg-pol-accent">NO SURPRISES.</span>
          </h1>
        </div>

        <div class="vg-pol-grid">
          <div
            class="vg-pol-card"
            v-for="(policy, idx) in policies"
            :key="policy.title"
            :class="{ 'vg-pol-card-center': idx === 4 }"
          >
            <div class="vg-pol-badge">
              <span class="vg-pol-emoji">{{ policy.icon }}</span>
            </div>
            <h3 class="vg-pol-title">{{ policy.title }}</h3>
            <p class="vg-pol-company">VAN GOgh Removals LTD (Company No: 17212097)</p>
            <a :href="policy.url" target="_blank" rel="noopener" class="vg-pol-btn">
              View Full Policy →
            </a>
          </div>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup>
const policies = [
  {
    icon: '🌱',
    title: 'Environmental Management Policy',
    url: 'https://drive.google.com/file/d/1tqzMtXB7OIThQBcD_RqIqHjWm7EGkrnC/view?usp=sharing'
  },
  {
    icon: '🦺',
    title: 'Health, Safety and Welfare Policy',
    url: 'https://drive.google.com/file/d/1YnlTJbURru0DQy6OwH9q4lKPveYzwR1p/view?usp=sharing'
  },
  {
    icon: '🤝',
    title: 'Modern Slavery and Human Trafficking Statement',
    url: 'https://drive.google.com/file/d/1B965JbmoUlIArKIQe8G4vi_hZ43jzq2p/view?usp=sharing'
  },
  {
    icon: '⭐',
    title: 'Quality Assurance Policy',
    url: 'https://drive.google.com/file/d/1TjoSbfgH7uMsUp4AAlC7zeFLoWuPSLoo/view?usp=sharing'
  },
  {
    icon: '📋',
    title: 'Risk Assessment Policy',
    url: 'https://drive.google.com/file/d/1vHpMCVwiZXsX7oc1n0GE1qLzRw-rFRQ-/view?usp=sharing'
  }
]
</script>

<style scoped>
.vg-pol-sec {
  background-color: #123f68;
  min-height: 1373px;
  padding: 66px 0 96px;
}

.vg-pol-header {
  text-align: center;
  margin-bottom: 62px;
}

.vg-pol-eyebrow {
  color: #f6c944;
  font-size: 17.52px;
  font-weight: 800;
  margin-bottom: 10px;
}

.vg-pol-h1 {
  font-size: clamp(34px, 5.53vw, 76.45px);
  font-weight: 900;
  line-height: 1.12;
  color: #f8f6f0;
  margin: 0;
}

.vg-pol-accent {
  color: #f6c944;
}

.vg-pol-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px 36px;
  max-width: 1210px;
  margin: 0 auto;
}

.vg-pol-card {
  background-color: #ffffff;
  border-radius: 22px;
  padding: 36px 46px 40px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.vg-pol-card-center {
  grid-column: 1 / -1;
  width: calc(50% - 18px);
  justify-self: center;
}

.vg-pol-badge {
  width: 76px;
  height: 76px;
  background-color: #fff5c9;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.vg-pol-emoji {
  font-size: 30.34px;
  line-height: 1;
}

.vg-pol-title {
  font-family: 'Manrope', sans-serif;
  font-size: 21.9px;
  font-weight: 800;
  line-height: 1.3;
  color: #123f68;
  margin: 22px 0 12px;
}

.vg-pol-company {
  font-size: 17.52px;
  line-height: 1.5;
  color: #17324a;
  margin: 0 0 26px;
}

.vg-pol-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #123f68;
  color: #ffffff;
  border: 1px solid #f6c944;
  border-radius: 43.8px;
  padding: 13px 28px;
  font-size: 16px;
  font-weight: 800;
  text-decoration: none;
  transition: transform 0.15s ease;
}

.vg-pol-btn:hover {
  transform: translateY(-1px);
}

@media (max-width: 860px) {
  .vg-pol-grid {
    grid-template-columns: 1fr;
  }
  .vg-pol-card-center {
    width: 100%;
  }
  .vg-pol-card {
    padding: 28px 24px;
  }
}
</style>
