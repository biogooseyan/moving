<template>
  <q-page class="vg-home-page">
    <!-- Section 1: Hero -->
    <section class="vg-hero">
      <div class="vg-container vg-hero-grid">
        <div class="vg-hero-left">
          <p class="vg-eyebrow vg-hero-eyebrow">LONDON &amp; UK REMOVALS</p>
          <h1 class="vg-hero-h1">
            THE ART<br>
            OF A<br>
            <span class="vg-hero-accent">STRESS FREE</span><br>
            MOVE
          </h1>
          <p class="vg-hero-sub">
            Personal removals from a small family-run team that stays close to your move
            from the first message to moving day.
          </p>
          <div class="vg-hero-btns">
            <button type="button" class="vg-pill-btn vg-pill-navy vg-hero-btn-primary" @click="calculatorOpen = true">
              Get a free quote →
            </button>
            <a href="https://wa.me/447388863243" target="_blank" rel="noopener" class="vg-pill-btn vg-pill-white vg-hero-btn-call">
              Call us
            </a>
          </div>
        </div>
        <div class="vg-hero-right">
          <img
            src="https://static.wixstatic.com/media/67bf4e_dab5c5ff144e45058ce8c77315ca435d~mv2.jpg/v1/fill/w_634,h_817,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/682049258_35492511437029123_4397922387964949866_n.jpg"
            alt="Van Gogh Sunflowers in moving box"
            class="vg-hero-img"
          >
        </div>
      </div>
    </section>

    <!-- Section 2: Quote CTA -->
    <section class="vg-quote-cta-sec">
      <div class="vg-container">
        <button type="button" class="vg-quote-cta" @click="calculatorOpen = true">
          <span class="vg-quote-cta-text">
            <span class="vg-quote-cta-eyebrow">FREE · NO OBLIGATION · 60 SECONDS</span>
            <span class="vg-quote-cta-title">Get a quote</span>
          </span>
          <span class="vg-quote-cta-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
              <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </button>
      </div>
    </section>

    <!-- Section 3: Trust Bar -->
    <section class="vg-trust-bar">
      <div class="vg-trust-grid">
        <div class="vg-trust-item" v-for="stat in stats" :key="stat.title">
          <p class="vg-trust-title">{{ stat.title }}</p>
          <p class="vg-trust-sub">{{ stat.sub }}</p>
        </div>
      </div>
    </section>

    <!-- Section 3: Services -->
    <section class="vg-services-sec">
      <div class="vg-container">
        <div class="vg-sec-header-center">
          <p class="vg-eyebrow text-deep-navy">SERVICES</p>
          <h2 class="vg-sec-h2 text-deep-navy">What Do You Need Help With?</h2>
          <p class="vg-sec-sub text-body-navy">
            Choose what sounds closest. We’ll shape the details around your move.
          </p>
        </div>

        <div class="vg-services-grid">
          <div class="vg-service-card" v-for="service in services" :key="service.id">
            <div class="vg-service-icon-box">
              <span class="vg-service-emoji">{{ service.icon }}</span>
            </div>
            <h3 class="vg-service-title">{{ service.title }}</h3>
            <p class="vg-service-desc">{{ service.desc }}</p>
            <router-link :to="service.link" class="vg-pill-btn vg-service-explore">
              Explore →
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: How It Works -->
    <section class="vg-how-sec">
      <div class="vg-container">
        <div class="vg-how-top">
          <div>
            <p class="vg-eyebrow text-yellow">HOW IT WORKS</p>
            <h2 class="vg-sec-h2 text-cream vg-how-title">
              From First Message To Moving Day
            </h2>
          </div>
          <p class="vg-how-aside">
            We keep the process clear, flexible and easy to change if your plans move too
          </p>
        </div>

        <div class="vg-timeline-grid">
          <div class="vg-timeline-step" v-for="(step, idx) in steps" :key="idx">
            <div class="vg-timeline-track">
              <span class="vg-timeline-dot"></span>
              <span class="vg-timeline-line"></span>
            </div>
            <p class="vg-timeline-num">{{ String(idx + 1).padStart(2, '0') }}</p>
            <p class="vg-timeline-title">{{ step.title }}</p>
            <p class="vg-timeline-desc">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 5: Why VAN GOgh Removals -->
    <section class="vg-why-sec">
      <div class="vg-container vg-why-grid">
        <div class="vg-why-left">
          <p class="vg-eyebrow text-deep-navy">WHY VAN GOGH REMOVALS</p>
          <h2 class="vg-sec-h2 text-navy vg-why-title">
            Small Enough To Care<br>
            Ready For<br>
            The Whole Move
          </h2>
        </div>
        <div class="vg-why-list">
          <div class="vg-why-row" v-for="benefit in benefits" :key="benefit.title">
            <h3 class="vg-why-item-title">{{ benefit.title }}</h3>
            <p class="vg-why-item-desc">{{ benefit.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 6: About Us / Team -->
    <section class="vg-team-sec">
      <div class="vg-container">
        <div class="vg-sec-header-center">
          <p class="vg-eyebrow text-yellow">ABOUT US</p>
          <h2 class="vg-sec-h2 text-cream vg-team-heading">
            You Should Know Who Is Moving Your Home
          </h2>
          <p class="vg-sec-sub text-cream">
            We are a small, family-run team. That means your move stays personal and the people you speak to stay involved.
          </p>
        </div>

        <div class="vg-team-cards">
          <div class="vg-team-card" v-for="member in team" :key="member.name">
            <div class="vg-team-photo-box">
              <img :src="member.image" :alt="member.name" class="vg-team-photo">
            </div>
            <p class="vg-team-role">{{ member.role }}</p>
            <h3 class="vg-team-name">{{ member.name }}</h3>
            <p class="vg-team-quote">“{{ member.quote }}”</p>
            <router-link to="/about" class="vg-team-link">
              {{ member.btnLabel }}
            </router-link>
          </div>
        </div>

        <div class="vg-team-cta-wrap">
          <router-link to="/about" class="vg-pill-btn vg-pill-yellow vg-story-btn">
            Our Story →
          </router-link>
        </div>
      </div>
    </section>

    <!-- Section 7: Reviews Preview -->
    <section class="vg-reviews-sec">
      <div class="vg-container vg-reviews-grid">
        <div class="vg-reviews-left">
          <p class="vg-eyebrow text-deep-navy">REVIEWS</p>
          <h2 class="vg-sec-h2 text-deep-navy">What It Feels Like To Move With Us.</h2>
          <div class="vg-reviews-btn-wrap">
            <router-link to="/reviews" class="vg-pill-btn vg-pill-white vg-reviews-btn">
              See more reviews →
            </router-link>
          </div>
        </div>

        <div class="vg-reviews-right">
          <div class="vg-review-shot-card">
            <img
              src="https://static.wixstatic.com/media/67bf4e_0642c937fc0841b8b401c507d1e0edd1~mv2.png/v1/crop/x_0,y_324,w_682,h_198/fill/w_641,h_186,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/reviews.png"
              alt="5-star customer review"
              class="vg-review-shot-img"
            >
          </div>
          <div class="vg-review-shot-card">
            <img
              src="https://static.wixstatic.com/media/67bf4e_0642c937fc0841b8b401c507d1e0edd1~mv2.png/v1/crop/x_0,y_583,w_682,h_205/fill/w_641,h_193,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/reviews.png"
              alt="Customer recommendation on Facebook"
              class="vg-review-shot-img"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- Section 8: Real Moves Gallery Carousel -->
    <section class="vg-gallery-sec">
      <div class="vg-container">
        <div class="vg-sec-header-center">
          <p class="vg-eyebrow text-deep-navy">REAL MOVES. REAL PEOPLE.</p>
          <h2 class="vg-sec-h2 text-deep-navy vg-gallery-title">
            See What Moving With Us Feels Like.
          </h2>
        </div>

        <div class="vg-carousel-wrap">
          <button
            type="button"
            class="vg-carousel-arrow vg-carousel-prev"
            aria-label="Previous photos"
            @click="scrollCarousel(-1)"
          >
            <svg viewBox="0 0 26 40" width="14" height="21" fill="none">
              <path d="M22 4L6 20L22 36" stroke="#123F68" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <div class="vg-carousel-track" ref="carouselTrack">
            <div
              class="vg-carousel-slide"
              v-for="(imgUrl, idx) in carouselImages"
              :key="idx"
              @click="openLightbox(idx)"
            >
              <img :src="imgUrl" :alt="`Move photo ${idx + 1}`" class="vg-carousel-img" loading="lazy">
            </div>
          </div>

          <button
            type="button"
            class="vg-carousel-arrow vg-carousel-next"
            aria-label="Next photos"
            @click="scrollCarousel(1)"
          >
            <svg viewBox="0 0 26 40" width="14" height="21" fill="none">
              <path d="M4 4L20 20L4 36" stroke="#123F68" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>

        <div class="vg-gallery-cta-wrap">
          <router-link to="/gallery" class="vg-pill-btn vg-pill-white vg-gallery-btn">
            View Full Gallery →
          </router-link>
        </div>
      </div>
    </section>

    <!-- Section 9: Care You Can See -->
    <section class="vg-care-sec">
      <div class="vg-container vg-care-grid">
        <div class="vg-care-img-wrap">
          <img
            src="https://static.wixstatic.com/media/67bf4e_089399d22ba342d587a479ccc5082035~mv2.png/v1/crop/x_0,y_554,w_1086,h_828/fill/w_658,h_502,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ChatGPT%20Image%2020%20%D1%81%D0%B5%D1%80%D0%BF_%202026%20%D1%80_%2C%2021_30_46.png"
            alt="Packed Luton van interior with transit blankets and boxes"
            class="vg-care-img"
          >
        </div>
        <div class="vg-care-right">
          <p class="vg-eyebrow text-deep-navy">YOUR BELONGINGS TRAVEL PROTECTED</p>
          <h2 class="vg-sec-h2 text-deep-navy">Care You Can See</h2>
          <p class="vg-care-desc">
            Our Luton vans carry transit blankets, heavy-duty straps and protective equipment. Click the points to see how we protect a move.
          </p>
          <div class="vg-care-points">
            <div class="vg-care-point">Goods in Transit Insurance ✓</div>
            <div class="vg-care-point">Public Liability Insurance ✓</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 10: FAQs -->
    <section class="vg-faq-sec">
      <div class="vg-container">
        <div class="vg-sec-header-center">
          <p class="vg-eyebrow text-deep-navy">FAQS</p>
          <h2 class="vg-sec-h2 text-deep-navy vg-faq-heading">
            Questions Before You Book?
          </h2>
          <p class="vg-sec-sub text-body-navy vg-faq-sub">
            Ask us directly, or start with the questions customers ask us most.
          </p>
        </div>

        <div class="vg-faq-list">
          <div class="vg-faq-item" v-for="(faq, idx) in faqs" :key="faq.question">
            <button
              type="button"
              class="vg-faq-trigger"
              :aria-expanded="openFaq === idx"
              @click="toggleFaq(idx)"
            >
              <span>{{ faq.question }}</span>
              <svg
                class="vg-faq-chevron"
                :class="{ open: openFaq === idx }"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M6 9L12 15L18 9"
                  stroke="#FFFFFF"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
            <div v-show="openFaq === idx" class="vg-faq-answer">
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 11: Bottom CTA Card -->
    <section class="vg-bottom-cta-sec">
      <div class="vg-container">
        <div class="vg-bottom-cta-card">
          <div class="vg-bottom-cta-content">
            <p class="vg-eyebrow text-yellow">ONE LESS THING TO WORRY ABOUT</p>
            <h2 class="vg-bottom-cta-h2">Leave The Moving Part To Us.</h2>
            <p class="vg-bottom-cta-sub">
              Tell us where you're going, show us what you're taking and we'll build the service around you.
            </p>
          </div>
          <div class="vg-bottom-cta-actions">
            <router-link to="/contact" class="vg-pill-btn vg-pill-yellow vg-bottom-cta-btn">
              Get My Free Quote →
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Lightbox Modal -->
    <QuoteCalculator v-model="calculatorOpen" />

    <q-dialog v-model="lightboxOpen">
      <div class="vg-lightbox" @click="closeLightbox">
        <button type="button" class="vg-lightbox-close" aria-label="Close" @click.stop="closeLightbox">✕</button>
        <button
          type="button"
          class="vg-lightbox-nav vg-lightbox-prev"
          aria-label="Previous"
          :disabled="lightboxIndex === 0"
          @click.stop="prevImage"
        >‹</button>
        <img :src="carouselImages[lightboxIndex]" :alt="`Move photo ${lightboxIndex + 1}`" class="vg-lightbox-img" @click.stop>
        <button
          type="button"
          class="vg-lightbox-nav vg-lightbox-next"
          aria-label="Next"
          :disabled="lightboxIndex === carouselImages.length - 1"
          @click.stop="nextImage"
        >›</button>
        <div class="vg-lightbox-counter">{{ lightboxIndex + 1 }} / {{ carouselImages.length }}</div>
      </div>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import QuoteCalculator from '../components/calculator/QuoteCalculator.vue'

const calculatorOpen = ref(false)

const stats = [
  { title: '4+ years', sub: 'Experience' },
  { title: 'Fully insured', sub: 'Goods in Transit + Public Liability' },
  { title: 'Family run', sub: 'Small team, personal service' },
  { title: 'UK-wide', sub: 'London based' }
]

const services = [
  {
    id: 'house-removals',
    icon: '🏠',
    title: 'House Removals',
    desc: 'A complete moving service, from loading to placing furniture in the right rooms.',
    link: '/services/house-removals'
  },
  {
    id: 'packing-services',
    icon: '📦',
    title: 'Packing Services',
    desc: 'Full, part or fragile-item packing with materials supplied when needed.',
    link: '/services/packing-services'
  },
  {
    id: 'man-van',
    icon: '🚚',
    title: 'Man & Van',
    desc: 'Flexible help for smaller moves, deliveries, collections and student moves.',
    link: '/services/man-van'
  },
  {
    id: 'long-distance',
    icon: '🗺️',
    title: 'Long Distance',
    desc: 'Individually planned removals across the UK, including multi-day moves.',
    link: '/services/long-distance'
  }
]

const steps = [
  { title: 'Tell us about your move', desc: 'Addresses, date and the basics.' },
  { title: 'Show us what you’re moving', desc: 'Photos, video or an inventory.' },
  { title: 'We make the plan', desc: 'Movers, vans and the right services.' },
  { title: 'Choose your quote', desc: 'Hourly or fixed, depending on the move.' },
  { title: 'Moving day', desc: 'We handle the heavy work.' }
]

const benefits = [
  {
    title: 'Personal service',
    desc: 'You are not another booking number. We know your move and stay involved.'
  },
  {
    title: 'Flexible around you',
    desc: 'Full packing, one room, storage, extra stops or a schedule that needs adjusting.'
  },
  {
    title: 'One team from start to finish',
    desc: 'We can pack, dismantle, load, transport, unload and reassemble.'
  },
  {
    title: 'Fast communication',
    desc: 'We answer calls and messages promptly and stay available when needed, especially before and during moving day.'
  },
  {
    title: 'Fully insured',
    desc: 'Goods in Transit and Public Liability insurance for extra peace of mind.'
  }
]

const team = [
  {
    name: 'Anna',
    role: 'MOVING LOGISTICIAN',
    quote: 'I’m the person who probably thinks about your move more than you do.',
    image: 'https://static.wixstatic.com/media/67bf4e_c74b6644cd864bd2900f51e976fed11f~mv2.jpg/v1/crop/x_0,y_0,w_2316,h_3085/fill/w_494,h_658,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_5100%202.jpg',
    btnLabel: 'Meet Anna →'
  },
  {
    name: 'Ivan',
    role: 'DIRECTOR & LEAD MOVER',
    quote: 'Stairs? Awkward wardrobe? Sofa that definitely came through this door somehow? We’ll figure it out.',
    image: 'https://static.wixstatic.com/media/67bf4e_e401a247cf574f7597a11458cffcb855~mv2.jpg/v1/fill/w_494,h_658,fp_0.77_0.30,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/ivan.jpg',
    btnLabel: 'Meet Ivan →'
  }
]

const carouselImages = [
  'https://static.wixstatic.com/media/67bf4e_c8393a22f5f24f4fa7feae211862e391~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_c8393a22f5f24f4fa7feae211862e391~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_4d10e5fe345c474c867886584a7ccdc6~mv2.png/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_4d10e5fe345c474c867886584a7ccdc6~mv2.png',
  'https://static.wixstatic.com/media/67bf4e_776be9305c03429e9e7091a2f6c044eb~mv2.png/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_776be9305c03429e9e7091a2f6c044eb~mv2.png',
  'https://static.wixstatic.com/media/67bf4e_e3ce7fd388ba484ea679b6937147bf78~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_e3ce7fd388ba484ea679b6937147bf78~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_29f8c22b08df468ebde2270fabab24f1~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_29f8c22b08df468ebde2270fabab24f1~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_014cec1a586448c69988aa9bbd411321~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_014cec1a586448c69988aa9bbd411321~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_980b8646ea4d4a4fad4b2994062dda58~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_980b8646ea4d4a4fad4b2994062dda58~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_06750d153d0d4c639b940458713e293a~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_06750d153d0d4c639b940458713e293a~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_4dfec88b289844279da868c9b26b8d32~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_4dfec88b289844279da868c9b26b8d32~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_3e0bcc9baa7c45f5a425b0a3633ba05b~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_3e0bcc9baa7c45f5a425b0a3633ba05b~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_540ea683a2d144439076c987ebe9d260~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_540ea683a2d144439076c987ebe9d260~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_7d04e8378af448e1bf7a36cd0bada7e2~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_7d04e8378af448e1bf7a36cd0bada7e2~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_1dc56e250d6f40ec8369c5bbbb140281~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_1dc56e250d6f40ec8369c5bbbb140281~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_5b5857f7316248bdbad3edfc7ce16442~mv2.png/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_5b5857f7316248bdbad3edfc7ce16442~mv2.png',
  'https://static.wixstatic.com/media/67bf4e_ca04bd284f8b4f578f8a5c3b2ac190fd~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_ca04bd284f8b4f578f8a5c3b2ac190fd~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_9bc285f98d4c46e5b8e4687b0e6bd17b~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_9bc285f98d4c46e5b8e4687b0e6bd17b~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_6af6a363670542e086983a69ac3cf9e3~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_6af6a363670542e086983a69ac3cf9e3~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_6170a5773612446d955609099e28a336~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_6170a5773612446d955609099e28a336~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_1ec53786ea0b4c6991ea08f50acb2c46~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_1ec53786ea0b4c6991ea08f50acb2c46~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_d337094461844767aae5510f7bcdd890~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_d337094461844767aae5510f7bcdd890~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_16460f8c28f54c0995eb97a523e8fed4~mv2.jpeg/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_16460f8c28f54c0995eb97a523e8fed4~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_672ffb09eaad45b995459a4db69c1265~mv2.png/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_672ffb09eaad45b995459a4db69c1265~mv2.png',
  'https://static.wixstatic.com/media/67bf4e_9900e1d57e1741f0bd3b2c4632154ee3~mv2.png/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_9900e1d57e1741f0bd3b2c4632154ee3~mv2.png',
  'https://static.wixstatic.com/media/67bf4e_b60037cfb24a4e15a8862d2af0639072~mv2.png/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_b60037cfb24a4e15a8862d2af0639072~mv2.png',
  'https://static.wixstatic.com/media/67bf4e_2fef130645834caa9184f04c94b4e968~mv2.png/v1/fit/w_960,h_1280,q_90,enc_avif,quality_auto/67bf4e_2fef130645834caa9184f04c94b4e968~mv2.png'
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
  },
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
  },
  {
    question: 'What is included in a full moving service?',
    answer: `Our full moving service is designed for customers who want us to take care of almost everything.\nDepending on your requirements, we can provide: Packing → Furniture dismantling → Loading → Transportation → Unloading → Furniture reassembly → Placing everything in the correct rooms.\nWe can also provide the necessary packing materials. You can simply tell us what you need and we'll organise the service around you.\nThe idea is simple: you worry less, and we handle the move.`
  },
  {
    question: 'Are you insured?',
    answer: `Yes. Van Gogh Removals Ltd is fully insured with Goods in Transit insurance and Public Liability insurance. This protects your belongings while they are being handled and transported and gives you extra peace of mind throughout your move.\nIf you would like to see our insurance documents before booking, just ask — we are always happy to provide them.`
  },
  {
    question: 'Do you dismantle and reassemble furniture?',
    answer: `Yes. We can dismantle furniture before moving and reassemble it again at your new home.\nBeds, tables, wardrobes and other furniture can usually be taken apart and rebuilt by our team. There is no separate dismantling or assembly fee — it is simply part of the time our team spends working on your move.\nIf you have something unusual or particularly complicated, send us a photo beforehand and we can check it for you.`
  },
  {
    question: 'Can you pack my home?',
    answer: `Absolutely. You can choose as much or as little help as you need.\nWe can provide a full packing service, where our team packs your entire home, or we can simply help with fragile or difficult items. If you prefer to pack yourself, that's perfectly fine too.\nYour move, your choice — we adapt the service around you.`
  },
  {
    question: 'Do you provide boxes and packing materials?',
    answer: `Yes. We can provide all the packing materials needed for your move, including moving boxes, wardrobe boxes, packing paper, bubble wrap, tape, stretch wrap and mattress covers.\nIf you book our full packing service, we can arrange everything with you before moving day so you don't have to worry about finding the right materials yourself.`
  },
  {
    question: 'Can you move us anywhere in the UK?',
    answer: `Yes. We are based in London but provide local and long-distance removals throughout the UK.\nWhether you're moving around the corner, across London or hundreds of miles away, we can organise the move around your requirements.\nFor longer-distance moves, we can also arrange the schedule over more than one day when necessary.`
  },
  {
    question: 'Do you charge extra for stairs?',
    answer: `We don't automatically add a separate charge simply because a property has stairs.\nHowever, access is important when calculating how long a move may take. A third-floor flat without a lift will naturally take longer to move than a ground-floor property.\nTell us about the access at both properties when requesting your quote and we'll take it into account from the beginning. No surprises on moving day.`
  },
  {
    question: "What happens if we're waiting for keys?",
    answer: `Don't panic — this happens quite often on moving day.\nIf you're buying a property and have to wait for the keys, we understand that the timing isn't always under your control.\nFor moves where waiting time could be an issue, we can discuss this with you beforehand and explain exactly how any waiting time will be handled.\nIf you have agreed a fixed-price move, the terms of your quotation will clearly explain what is included, so you know what to expect before moving day.`
  },
  {
    question: 'How many movers do I need?',
    answer: `It depends on the size of your move, the amount of furniture, access to the properties and how quickly the move needs to be completed.\nFor smaller moves, one mover and a Luton van may be enough. Most house moves are easier and faster with two movers, while larger homes, full packing services or time-sensitive moves may require three or more team members or an additional van.\nNot sure? Send us some photos, a video or an inventory list and we'll recommend the most practical option — not simply the most expensive one.`
  },
  {
    question: 'Can I travel in the van?',
    answer: `Sometimes, yes.\nOur Luton van may have an additional passenger seat available, depending on the number of movers required for your booking.\nPlease let us know in advance if you would like to travel with the team so we can confirm whether a seat will be available for your move.`
  },
  {
    question: 'How much does a house move cost?',
    answer: `Every move is different, so the price depends on several things: the amount you're moving, the number of movers required, distance, access, packing requirements and the estimated working time.\nWe offer both hourly rates and fixed-price quotations.\nFor a more accurate quote, you can send us an inventory, photos or a video of the property. For larger moves, we can also arrange a survey.\nAnd don't worry — asking for a quote doesn't commit you to anything.`
  },
  {
    question: 'Do you offer fixed-price removals?',
    answer: `Yes.\nIf you prefer to know exactly what your move will cost before moving day, we can provide a fixed-price quotation after assessing your requirements.\nOnce we agree a fixed price for the specified service, that is the price you pay. If the job takes longer than we estimated because of normal moving-day delays or because we underestimated the workload, that's our risk — not yours.\nNo unexpected bill at the end of the day.`
  },
  {
    question: 'Can you arrange storage for me?',
    answer: `Yes. If you need storage before, during or after your move, we can help.\nWe can help you find a suitable storage facility, deliver your belongings there and collect them again when you're ready to move into your new home.\nWe always recommend keeping the storage unit in your own name, so you have direct access to your belongings whenever you need them.`
  },
  {
    question: 'Can you move fragile or valuable items?',
    answer: `Yes. We regularly move fragile and delicate belongings and take extra care to protect them throughout the move.\nOur vans are equipped with protective transit blankets, heavy-duty straps and other professional moving equipment. We can also provide additional packing and protection for TVs, mirrors, artwork, glassware and other fragile items.\nIf you have something particularly valuable or unusual, let us know before moving day so we can prepare properly.`
  },
  {
    question: 'Do I need to pay a deposit?',
    answer: `For confirmed bookings, we usually ask for a small deposit to secure your moving date in our diary.\nOnce the deposit is received, your agreed date and moving slot are reserved for you.\nThe remaining balance is then paid according to the terms agreed for your move.`
  }
]

const openFaq = ref(null)
const toggleFaq = (idx) => {
  openFaq.value = openFaq.value === idx ? null : idx
}

const carouselTrack = ref(null)
const scrollCarousel = (dir) => {
  if (!carouselTrack.value) return
  const step = 314 * 2
  carouselTrack.value.scrollBy({ left: dir * step, behavior: 'smooth' })
}

const lightboxOpen = ref(false)
const lightboxIndex = ref(0)

const openLightbox = (idx) => {
  lightboxIndex.value = idx
  lightboxOpen.value = true
}

const closeLightbox = () => {
  lightboxOpen.value = false
}

const prevImage = () => {
  if (lightboxIndex.value > 0) lightboxIndex.value--
}

const nextImage = () => {
  if (lightboxIndex.value < carouselImages.length - 1) lightboxIndex.value++
}
</script>

<style scoped>
.text-deep-navy { color: #0b2d4b; }
.text-body-navy { color: #17324a; }
.text-navy { color: #123f68; }
.text-cream { color: #f8f6f0; }
.text-yellow { color: #f6c944; }

.vg-sec-header-center {
  text-align: center;
  margin-bottom: 46px;
}

.vg-sec-h2 {
  font-family: 'Inter', sans-serif;
  font-size: clamp(32px, 4.75vw, 65.7px);
  font-weight: 900;
  line-height: 1;
  text-transform: capitalize;
  margin: 0;
}

.vg-sec-sub {
  font-size: 17.52px;
  line-height: 28.03px;
  margin: 12px auto 0;
}

/* 1. Hero */
.vg-hero {
  background-color: #f8f6f0;
  padding: 82px 0 90px;
}

.vg-hero-grid {
  display: grid;
  grid-template-columns: 1fr 634px;
  gap: 24px;
  align-items: start;
}

.vg-hero-eyebrow {
  color: #0b2d4b;
  margin-bottom: 0;
}

.vg-hero-h1 {
  font-family: 'Inter', sans-serif;
  font-size: clamp(48px, 9.5vw, 131.34px);
  font-weight: 900;
  line-height: 1;
  text-transform: uppercase;
  color: #0b2d4b;
  margin: 0 0 14px;
}

.vg-hero-accent {
  color: #f6c944;
}

.vg-hero-sub {
  font-size: 17.52px;
  line-height: 28.03px;
  color: #17324a;
  max-width: 581px;
  margin: 0 0 42px;
}

.vg-hero-btns {
  display: flex;
  align-items: center;
  gap: 13px;
  flex-wrap: wrap;
}

.vg-hero-btn-primary {
  min-width: 226px;
  height: 76px;
}

.vg-hero-btn-call {
  min-width: 155px;
  height: 76px;
}

.vg-hero-img {
  width: 100%;
  max-width: 634px;
  height: auto;
  aspect-ratio: 634 / 817;
  object-fit: cover;
  border-radius: 0;
}

/* 2. Quote CTA */
.vg-quote-cta-sec {
  background-color: #f8f6f0;
  padding: 0 0 64px;
}

.vg-quote-cta {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 34px 48px;
  border: none;
  border-radius: 28px;
  background: linear-gradient(120deg, #123f68 0%, #0b2d4b 62%, #8f4a20 100%);
  color: #f8f6f0;
  cursor: pointer;
  text-align: left;
  font-family: 'Inter', sans-serif;
  box-shadow: 0 18px 40px rgba(11, 45, 75, 0.22);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  position: relative;
  overflow: hidden;
}

.vg-quote-cta::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 88% 20%, rgba(246, 201, 68, 0.28), transparent 55%);
  pointer-events: none;
}

.vg-quote-cta:hover {
  transform: translateY(-3px);
  box-shadow: 0 26px 52px rgba(11, 45, 75, 0.3);
}

.vg-quote-cta-text {
  display: flex;
  flex-direction: column;
  gap: 6px;
  position: relative;
  z-index: 1;
}

.vg-quote-cta-eyebrow {
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #f6c944;
}

.vg-quote-cta-title {
  font-family: 'Manrope', 'Inter', sans-serif;
  font-size: clamp(34px, 5vw, 62px);
  font-weight: 800;
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: -0.01em;
}

.vg-quote-cta-icon {
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: #f6c944;
  color: #123f68;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
}

.vg-quote-cta:hover .vg-quote-cta-icon {
  transform: translateX(4px);
}

/* 3. Trust Bar */
.vg-trust-bar {
  background-color: #123f68;
  min-height: 121px;
}

.vg-trust-grid {
  max-width: 1383px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.vg-trust-item {
  padding: 20px 24px 22px;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-right: 1px solid rgba(255, 255, 255, 0.35);
}

.vg-trust-item:last-child {
  border-right: none;
}

.vg-trust-title {
  font-size: 21.9px;
  font-weight: 700;
  line-height: 35.04px;
  color: #f8f6f0;
  margin: 0 0 8px;
}

.vg-trust-sub {
  font-size: 17.52px;
  font-weight: 400;
  line-height: 28.03px;
  color: #f8f6f0;
  margin: 0;
}

/* 3. Services */
.vg-services-sec {
  background-color: #f8f6f0;
  padding: 90px 0 111px;
}

.vg-services-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 9px;
}

.vg-service-card {
  background-color: #ffffff;
  border-radius: 21.9px;
  min-height: 439px;
  padding: 36px 26px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.vg-service-icon-box {
  width: 88px;
  height: 88px;
  background-color: #fff5c9;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.vg-service-emoji {
  font-size: 40.68px;
  line-height: 1;
}

.vg-service-title {
  font-family: 'Manrope', sans-serif;
  font-size: 24.03px;
  font-weight: 800;
  line-height: 33.64px;
  color: #0b2d4b;
  margin: 22px 0 18px;
}

.vg-service-desc {
  font-size: 20.14px;
  font-weight: 400;
  line-height: 32.22px;
  color: #17324a;
  margin: 0 0 28px;
  flex: 1;
}

.vg-service-explore {
  width: 155px;
  height: 66px;
  background-color: #ffffff;
  color: #123f68;
  border: 1px solid #17324a;
}

/* 4. How It Works */
.vg-how-sec {
  background-color: #123f68;
  padding: 63px 0 84px;
}

.vg-how-top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 40px;
  margin-bottom: 72px;
}

.vg-how-title {
  max-width: 748px;
}

.vg-how-aside {
  font-size: 17.52px;
  line-height: 28.03px;
  color: #f8f6f0;
  max-width: 333px;
  margin: 0;
}

.vg-timeline-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}

.vg-timeline-track {
  display: flex;
  align-items: center;
  margin-bottom: 18px;
}

.vg-timeline-dot {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background-color: #f6c944;
  border: 3px solid #e6eaf0;
  flex-shrink: 0;
}

.vg-timeline-line {
  height: 1px;
  background-color: #ffffff;
  flex: 1;
}

.vg-timeline-num {
  font-size: 15.33px;
  font-weight: 600;
  line-height: 24.53px;
  color: #f8f6f0;
  margin: 0 0 6px;
}

.vg-timeline-title {
  font-size: 19.66px;
  font-weight: 700;
  line-height: 31.46px;
  color: #f8f6f0;
  margin: 0 0 18px;
}

.vg-timeline-desc {
  font-size: 15.33px;
  font-weight: 400;
  line-height: 24.53px;
  color: #f8f6f0;
  margin: 0;
}

/* 5. Why VAN GOgh */
.vg-why-sec {
  background-color: #e6eaf0;
  padding: 76px 0 86px;
}

.vg-why-grid {
  display: grid;
  grid-template-columns: 483px 1fr;
  gap: 96px;
  align-items: start;
}

.vg-why-title {
  text-transform: capitalize;
}

.vg-why-list {
  border-top: 1px solid rgba(11, 45, 75, 0.3);
}

.vg-why-row {
  padding: 20px 0 22px;
  border-bottom: 1px solid rgba(11, 45, 75, 0.3);
}

.vg-why-item-title {
  font-size: 24.09px;
  font-weight: 800;
  line-height: 38.54px;
  color: #0b2d4b;
  margin: 0 0 4px;
}

.vg-why-item-desc {
  font-size: 17.52px;
  font-weight: 400;
  line-height: 28.03px;
  color: #0b2d4b;
  margin: 0;
}

/* 6. About Us / Team */
.vg-team-sec {
  background-color: #123f68;
  padding: 58px 0 56px;
}

.vg-team-heading {
  max-width: 875px;
  margin: 0 auto 12px;
}

.vg-team-cards {
  display: grid;
  grid-template-columns: repeat(2, 494px);
  gap: 66px;
  justify-content: center;
  margin-top: 64px;
}

.vg-team-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.vg-team-photo-box {
  width: 494px;
  height: 657px;
  border: 1px solid #f6c944;
  border-radius: 21.9px;
  overflow: hidden;
}

.vg-team-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.vg-team-role {
  font-size: 15.33px;
  font-weight: 700;
  color: #f6c944;
  text-transform: uppercase;
  margin: 22px 0 12px;
}

.vg-team-name {
  font-size: clamp(36px, 4.75vw, 65.7px);
  font-weight: 900;
  line-height: 1;
  color: #f8f6f0;
  margin: 0 0 16px;
}

.vg-team-quote {
  font-size: 17.52px;
  line-height: 28.03px;
  color: #f8f6f0;
  max-width: 440px;
  margin: 0 0 28px;
}

.vg-team-link {
  font-size: 19.71px;
  font-weight: 700;
  line-height: 31.54px;
  color: #f6c944;
  text-decoration: none;
}

.vg-team-cta-wrap {
  display: flex;
  justify-content: center;
  margin-top: 72px;
}

.vg-story-btn {
  width: 193px;
  height: 66px;
}

/* 7. Reviews Preview */
.vg-reviews-sec {
  background-color: #f8f6f0;
  padding: 55px 0 65px;
}

.vg-reviews-grid {
  display: grid;
  grid-template-columns: 593px 641px;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
}

.vg-reviews-btn-wrap {
  margin-top: 42px;
  display: flex;
  justify-content: center;
}

.vg-reviews-btn {
  width: 236px;
  height: 73px;
  border-color: #123f68;
  color: #123f68;
}

.vg-reviews-right {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.vg-review-shot-card {
  border: 1px solid rgba(18, 63, 104, 0.3);
  border-radius: 10.95px;
  overflow: hidden;
  background: #ffffff;
}

.vg-review-shot-img {
  width: 100%;
  height: auto;
}

/* 8. Gallery Carousel */
.vg-gallery-sec {
  background-color: #fff5c9;
  padding: 60px 0 70px;
}

.vg-gallery-title {
  max-width: 647px;
  margin: 0 auto;
}

.vg-carousel-wrap {
  position: relative;
  margin-top: 40px;
}

.vg-carousel-track {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.vg-carousel-track::-webkit-scrollbar {
  display: none;
}

.vg-carousel-slide {
  flex: 0 0 304px;
  height: 405px;
  scroll-snap-align: start;
  cursor: pointer;
  overflow: hidden;
}

.vg-carousel-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.25s ease;
}

.vg-carousel-slide:hover .vg-carousel-img {
  transform: scale(1.03);
}

.vg-carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.9);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 2;
}

.vg-carousel-prev { left: 20px; }
.vg-carousel-next { right: 20px; }

.vg-gallery-cta-wrap {
  display: flex;
  justify-content: center;
  margin-top: 56px;
}

.vg-gallery-btn {
  width: 252px;
  height: 60px;
  border-color: #123f68;
  color: #123f68;
}

/* 9. Care You Can See */
.vg-care-sec {
  background-color: #e6eaf0;
  padding: 68px 0 60px;
}

.vg-care-grid {
  display: grid;
  grid-template-columns: 658px 1fr;
  gap: 42px;
  align-items: center;
}

.vg-care-img {
  width: 100%;
  max-width: 658px;
  aspect-ratio: 658 / 502;
  object-fit: cover;
  border-radius: 28px;
}

.vg-care-desc {
  font-size: 17.52px;
  line-height: 28.03px;
  color: #17324a;
  margin: 14px 0 40px;
}

.vg-care-points {
  display: flex;
  flex-direction: column;
  gap: 36px;
  max-width: 490px;
}

.vg-care-point {
  font-size: clamp(22px, 2.5vw, 34.31px);
  font-weight: 800;
  line-height: 1.4;
  color: #17324a;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(11, 45, 75, 0.3);
}

/* 10. FAQs */
.vg-faq-sec {
  background-color: #f8f6f0;
  padding: 88px 0 40px;
}

.vg-faq-heading {
  font-weight: 800;
  max-width: 563px;
  margin: 0 auto 10px;
}

.vg-faq-sub {
  max-width: 548px;
}

/* 11. Bottom CTA Card */
.vg-bottom-cta-sec {
  background-color: #f8f6f0;
  padding: 0 0 34px;
}

.vg-bottom-cta-card {
  max-width: 1247px;
  min-height: 338px;
  margin: 0 auto;
  background-color: #123f68;
  border-radius: 32.85px;
  padding: 55px 38px 40px 32px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.vg-bottom-cta-h2 {
  font-size: clamp(32px, 4.75vw, 65.7px);
  font-weight: 800;
  line-height: 1;
  text-transform: capitalize;
  color: #ffffff;
  margin: 8px 0 12px;
}

.vg-bottom-cta-sub {
  font-size: 17.52px;
  line-height: 28.03px;
  color: #ffffff;
  max-width: 798px;
  margin: 0;
}

.vg-bottom-cta-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 28px;
}

.vg-bottom-cta-btn {
  width: 261px;
  height: 66px;
}

/* Lightbox */
.vg-lightbox {
  position: relative;
  background: rgba(0, 0, 0, 0.92);
  width: 90vw;
  max-width: 900px;
  height: 85vh;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
}

.vg-lightbox-img {
  max-width: 85%;
  max-height: 85%;
  object-fit: contain;
}

.vg-lightbox-close {
  position: absolute;
  top: 16px;
  right: 16px;
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 26px;
  cursor: pointer;
}

.vg-lightbox-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.15);
  border: none;
  color: #ffffff;
  font-size: 36px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  cursor: pointer;
}

.vg-lightbox-prev { left: 16px; }
.vg-lightbox-next { right: 16px; }

.vg-lightbox-counter {
  position: absolute;
  bottom: 14px;
  color: #ffffff;
  font-size: 14px;
}

/* Responsive */
@media (max-width: 1200px) {
  .vg-hero-grid {
    grid-template-columns: 1fr 460px;
  }
  .vg-why-grid {
    grid-template-columns: 380px 1fr;
    gap: 48px;
  }
  .vg-team-cards {
    grid-template-columns: repeat(2, minmax(0, 440px));
    gap: 36px;
  }
  .vg-team-photo-box {
    width: 100%;
    height: auto;
    aspect-ratio: 494 / 657;
  }
  .vg-reviews-grid {
    grid-template-columns: 1fr 1fr;
  }
  .vg-care-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 960px) {
  .vg-hero-grid,
  .vg-why-grid,
  .vg-reviews-grid,
  .vg-care-grid {
    grid-template-columns: 1fr;
  }
  .vg-trust-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .vg-trust-item {
    border-bottom: 1px solid rgba(255, 255, 255, 0.25);
  }
  .vg-services-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .vg-timeline-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 28px;
  }
  .vg-how-top {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 640px) {
  .vg-hero {
    padding: 40px 0 56px;
  }
  .vg-quote-cta-sec {
    padding: 0 0 44px;
  }
  .vg-quote-cta {
    padding: 24px 22px;
    border-radius: 22px;
    gap: 14px;
  }
  .vg-quote-cta-icon {
    width: 56px;
    height: 56px;
  }
  .vg-trust-grid,
  .vg-services-grid,
  .vg-timeline-grid,
  .vg-team-cards {
    grid-template-columns: 1fr;
  }
  .vg-trust-item {
    border-right: none;
  }
  .vg-bottom-cta-actions {
    justify-content: flex-start;
  }
  .vg-carousel-slide {
    flex: 0 0 260px;
    height: 346px;
  }
}
</style>
