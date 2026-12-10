<template>
  <q-page class="vg-mv-page">
    <section class="vg-mv-hero">
      <div class="vg-container vg-mv-grid">
        <div>
          <p class="vg-mv-eyebrow">MAN &amp; VAN / SMALL MOVES</p>
          <h1 class="vg-mv-h1">
            NOT EVERY<br>
            MOVE NEEDS<br>
            A LARGE<br>
            REMOVAL<br>
            TEAM
          </h1>

          <div class="vg-mv-body">
            <p>
              Our <strong>Man &amp; Van</strong> service is a flexible option for smaller house and flat moves, furniture collections, deliveries, student moves or simply moving a few items from one place to another.
            </p>
            <p>
              Choose <strong>one or two professional movers with a fully equipped Luton van</strong>. We can also dismantle and reassemble furniture if needed and make sure everything is properly protected during transportation.
            </p>
            <p class="vg-mv-bold">
              SMALL MOVE. SAME CARE. SAME STRESS-FREE SERVICE.
            </p>
          </div>
        </div>

        <div class="vg-mv-img-wrap">
          <img
            src="https://static.wixstatic.com/media/67bf4e_c0d4459ce40b4902b67106c09ec6b917~mv2.jpg/v1/fill/w_571,h_486,fp_0.21_0.31,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/ivan_edited.jpg"
            alt="Ivan in front of Van Gogh Removals Luton van"
            class="vg-mv-img"
          >
        </div>
      </div>
    </section>
  </q-page>
</template>

<style scoped>
.vg-mv-hero {
  background-color: #123f68;
  min-height: 964px;
  padding: 84px 0 96px;
}

.vg-mv-grid {
  display: grid;
  grid-template-columns: 1fr 571px;
  gap: 40px;
  align-items: start;
}

.vg-mv-eyebrow {
  font-size: 17.48px;
  font-weight: 800;
  color: #f6c944;
  text-transform: uppercase;
  margin: 0 0 6px;
}

.vg-mv-h1 {
  font-size: clamp(42px, 7vw, 96.87px);
  font-weight: 900;
  line-height: 1;
  color: #ffffff;
  text-transform: uppercase;
  margin: 0 0 90px;
}

.vg-mv-body {
  font-size: 17.48px;
  line-height: 1.65;
  color: #f8f6f0;
  max-width: 621px;
}

.vg-mv-body p {
  margin: 0 0 22px;
}

.vg-mv-bold {
  font-weight: 600;
  text-transform: uppercase;
  margin-top: 28px !important;
}

.vg-mv-img-wrap {
  padding-top: 42px;
}

.vg-mv-img {
  width: 100%;
  max-width: 571px;
  aspect-ratio: 571 / 486;
  object-fit: cover;
}

@media (max-width: 1100px) {
  .vg-mv-grid {
    grid-template-columns: 1fr;
  }
  .vg-mv-h1 {
    margin-bottom: 40px;
  }
  .vg-mv-img-wrap {
    padding-top: 0;
  }
}
</style>
