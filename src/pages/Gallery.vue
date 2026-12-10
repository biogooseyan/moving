<template>
  <q-page class="vg-gallery-page">
    <section class="vg-gal-sec">
      <div class="vg-container">
        <div class="vg-gal-header">
          <p class="vg-gal-eyebrow">GALLERY</p>
          <h1 class="vg-gal-h1">
            SEE WHAT MOVING<br>
            WITH US FEELS LIKE.
          </h1>
        </div>

        <div class="vg-gal-grid">
          <div
            class="vg-gal-item"
            v-for="(imgUrl, idx) in galleryImages"
            :key="idx"
            @click="openLightbox(idx)"
          >
            <img :src="imgUrl" :alt="`Move photo ${idx + 1}`" class="vg-gal-img" loading="lazy">
          </div>
        </div>
      </div>
    </section>

    <q-dialog v-model="lightboxOpen">
      <div class="vg-lightbox" @click="lightboxOpen = false">
        <button type="button" class="vg-lightbox-close" aria-label="Close" @click.stop="lightboxOpen = false">✕</button>
        <button
          type="button"
          class="vg-lightbox-nav vg-lightbox-prev"
          aria-label="Previous"
          :disabled="lightboxIndex === 0"
          @click.stop="lightboxIndex > 0 && lightboxIndex--"
        >‹</button>
        <img :src="galleryImages[lightboxIndex]" :alt="`Move photo ${lightboxIndex + 1}`" class="vg-lightbox-img" @click.stop>
        <button
          type="button"
          class="vg-lightbox-nav vg-lightbox-next"
          aria-label="Next"
          :disabled="lightboxIndex === galleryImages.length - 1"
          @click.stop="lightboxIndex < galleryImages.length - 1 && lightboxIndex++"
        >›</button>
        <div class="vg-lightbox-counter">{{ lightboxIndex + 1 }} / {{ galleryImages.length }}</div>
      </div>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const galleryImages = [
  'https://static.wixstatic.com/media/67bf4e_ad5eb1e5af2144899fc65bff135ead2e~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_ad5eb1e5af2144899fc65bff135ead2e~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_06750d153d0d4c639b940458713e293a~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_06750d153d0d4c639b940458713e293a~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_4dfec88b289844279da868c9b26b8d32~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_4dfec88b289844279da868c9b26b8d32~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_3e0bcc9baa7c45f5a425b0a3633ba05b~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_3e0bcc9baa7c45f5a425b0a3633ba05b~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_f1a94525ef6f47f98178daa3f00bd3d4~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_f1a94525ef6f47f98178daa3f00bd3d4~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_540ea683a2d144439076c987ebe9d260~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_540ea683a2d144439076c987ebe9d260~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_7d04e8378af448e1bf7a36cd0bada7e2~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_7d04e8378af448e1bf7a36cd0bada7e2~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_8c45dc96c4104fbcafa37b7444820716~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_8c45dc96c4104fbcafa37b7444820716~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_c8393a22f5f24f4fa7feae211862e391~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_c8393a22f5f24f4fa7feae211862e391~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_4d10e5fe345c474c867886584a7ccdc6~mv2.png/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_4d10e5fe345c474c867886584a7ccdc6~mv2.png',
  'https://static.wixstatic.com/media/67bf4e_1dc56e250d6f40ec8369c5bbbb140281~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_1dc56e250d6f40ec8369c5bbbb140281~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_e3ce7fd388ba484ea679b6937147bf78~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_e3ce7fd388ba484ea679b6937147bf78~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_5b5857f7316248bdbad3edfc7ce16442~mv2.png/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_5b5857f7316248bdbad3edfc7ce16442~mv2.png',
  'https://static.wixstatic.com/media/67bf4e_ca04bd284f8b4f578f8a5c3b2ac190fd~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_ca04bd284f8b4f578f8a5c3b2ac190fd~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_29f8c22b08df468ebde2270fabab24f1~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_29f8c22b08df468ebde2270fabab24f1~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_9bc285f98d4c46e5b8e4687b0e6bd17b~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_9bc285f98d4c46e5b8e4687b0e6bd17b~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_6af6a363670542e086983a69ac3cf9e3~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_6af6a363670542e086983a69ac3cf9e3~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_980b8646ea4d4a4fad4b2994062dda58~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_980b8646ea4d4a4fad4b2994062dda58~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_014cec1a586448c69988aa9bbd411321~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_014cec1a586448c69988aa9bbd411321~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_f55c12f704d14e24b325e84063c75d76~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_f55c12f704d14e24b325e84063c75d76~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_6170a5773612446d955609099e28a336~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_6170a5773612446d955609099e28a336~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_1ec53786ea0b4c6991ea08f50acb2c46~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_1ec53786ea0b4c6991ea08f50acb2c46~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_d337094461844767aae5510f7bcdd890~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_d337094461844767aae5510f7bcdd890~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_16460f8c28f54c0995eb97a523e8fed4~mv2.jpeg/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_16460f8c28f54c0995eb97a523e8fed4~mv2.jpeg',
  'https://static.wixstatic.com/media/67bf4e_672ffb09eaad45b995459a4db69c1265~mv2.png/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_672ffb09eaad45b995459a4db69c1265~mv2.png',
  'https://static.wixstatic.com/media/67bf4e_9900e1d57e1741f0bd3b2c4632154ee3~mv2.png/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_9900e1d57e1741f0bd3b2c4632154ee3~mv2.png',
  'https://static.wixstatic.com/media/67bf4e_b60037cfb24a4e15a8862d2af0639072~mv2.png/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_b60037cfb24a4e15a8862d2af0639072~mv2.png',
  'https://static.wixstatic.com/media/67bf4e_2fef130645834caa9184f04c94b4e968~mv2.png/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_2fef130645834caa9184f04c94b4e968~mv2.png',
  'https://static.wixstatic.com/media/67bf4e_035d925dd3d74852907dfd935078a9a7~mv2.png/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_035d925dd3d74852907dfd935078a9a7~mv2.png',
  'https://static.wixstatic.com/media/67bf4e_776be9305c03429e9e7091a2f6c044eb~mv2.png/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_776be9305c03429e9e7091a2f6c044eb~mv2.png',
  'https://static.wixstatic.com/media/67bf4e_83d08c41cf3c4887b4583c5dec1ae780~mv2.png/v1/fill/w_600,h_600,q_90,enc_avif,quality_auto/67bf4e_83d08c41cf3c4887b4583c5dec1ae780~mv2.png'
]

const lightboxOpen = ref(false)
const lightboxIndex = ref(0)

const openLightbox = (idx) => {
  lightboxIndex.value = idx
  lightboxOpen.value = true
}
</script>

<style scoped>
.vg-gal-sec {
  background-color: #f8f6f0;
  padding: 80px 0 96px;
}

.vg-gal-header {
  text-align: center;
  margin-bottom: 62px;
}

.vg-gal-eyebrow {
  font-size: 17.48px;
  font-weight: 800;
  color: #f6c944;
  text-transform: uppercase;
  margin: 0 0 8px;
}

.vg-gal-h1 {
  font-size: clamp(38px, 7vw, 96.87px);
  font-weight: 900;
  line-height: 1.02;
  color: #123f68;
  text-transform: uppercase;
  margin: 0;
}

.vg-gal-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.vg-gal-item {
  aspect-ratio: 1 / 1;
  overflow: hidden;
  cursor: pointer;
}

.vg-gal-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.25s ease;
}

.vg-gal-item:hover .vg-gal-img {
  transform: scale(1.03);
}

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

@media (max-width: 900px) {
  .vg-gal-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
