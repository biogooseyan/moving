<template>
  <q-layout view="hHh lpr fff">
    <!-- Header -->
    <header class="vg-header">
      <div class="vg-header-inner">
        <router-link to="/" class="vg-logo-link" aria-label="VAN GOgh Removals Home">
          <img
            src="https://static.wixstatic.com/media/67bf4e_019e25bb2bb64ea3b55ba3a9b71d0ccf~mv2.png/v1/fill/w_208,h_67,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/VAN%20GOgh.png"
            alt="VAN GOgh Removals"
            class="vg-header-logo"
          >
        </router-link>

        <nav class="vg-nav" aria-label="Site">
          <router-link
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="vg-nav-link"
            :class="{ active: isNavActive(item.to) }"
          >
            {{ item.label }}
          </router-link>
        </nav>

        <div class="vg-header-actions">
          <router-link to="/contact#quote" class="vg-header-cta">
            GET A QUOTE &nbsp;→
          </router-link>
          <button
            type="button"
            class="vg-mobile-menu-btn"
            aria-label="Open menu"
            @click="leftDrawer = !leftDrawer"
          >
            <q-icon name="menu" size="28px" />
          </button>
        </div>
      </div>
    </header>

    <!-- Mobile Navigation Drawer -->
    <q-drawer v-model="leftDrawer" side="right" overlay bordered class="bg-navy-drawer" :width="260">
      <div class="vg-drawer-inner">
        <div class="vg-drawer-top">
          <button type="button" class="vg-drawer-close" aria-label="Close menu" @click="leftDrawer = false">
            <q-icon name="close" size="24px" />
          </button>
        </div>
        <div class="vg-drawer-links">
          <router-link
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="vg-drawer-link"
            :class="{ active: isNavActive(item.to) }"
            @click="leftDrawer = false"
          >
            {{ item.label }}
          </router-link>
          <router-link to="/contact#quote" class="vg-drawer-cta" @click="leftDrawer = false">
            GET A QUOTE →
          </router-link>
        </div>
      </div>
    </q-drawer>

    <!-- Main Page Content -->
    <q-page-container>
      <router-view />
    </q-page-container>

    <!-- Footer -->
    <footer class="vg-footer">
      <div class="vg-footer-inner">
        <div class="vg-footer-top">
          <div class="vg-footer-brand">
            <router-link to="/" aria-label="VAN GOgh Removals Home">
              <img
                src="https://static.wixstatic.com/media/67bf4e_b1286780b5074b74a09a2cf6cb9dd6a2~mv2.png/v1/fill/w_235,h_81,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/VAN%20GOgh%20(1).png"
                alt="VAN GOgh Removals"
                class="vg-footer-logo"
              >
            </router-link>
            <p class="vg-footer-sub">London &amp; UK Removals</p>
            <p class="vg-footer-tagline">The Art of a Stress-Free Move</p>
          </div>

          <div class="vg-footer-col">
            <p class="vg-footer-heading">SERVICES</p>
            <router-link to="/services/house-removals" class="vg-footer-link">House Removals</router-link>
            <router-link to="/services/packing-services" class="vg-footer-link">Packing Services</router-link>
            <router-link to="/services/man-van" class="vg-footer-link">Man &amp; Van / Small Moves</router-link>
            <router-link to="/services/long-distance" class="vg-footer-link">Long-Distance &amp; UK Removals</router-link>
          </div>

          <div class="vg-footer-col">
            <p class="vg-footer-heading">SERVICES AREA</p>
            <p class="vg-footer-text">London based, UK-wide</p>
          </div>

          <div class="vg-footer-col">
            <p class="vg-footer-heading">CONTACT</p>
            <a href="https://wa.me/447388863243" target="_blank" rel="noopener" class="vg-footer-link">+44 7388 863243</a>
            <a href="mailto:info@vangoghremovals.co.uk?subject=Tell%20us%20about%20your%20move" class="vg-footer-link">info@vangoghremovals.co.uk</a>
            <router-link to="/services/house-removals" class="vg-footer-link">House Removals</router-link>
          </div>
        </div>

        <div class="vg-footer-divider"></div>

        <div class="vg-footer-bottom">
          <p class="vg-footer-copy">© VAN GOgh Removals Ltd</p>
          <div class="vg-footer-bottom-links">
            <router-link to="/policies" class="vg-footer-link">Policies</router-link>
            <a href="https://wa.me/447388863243" target="_blank" rel="noopener" class="vg-footer-link">WhatsApp</a>
            <a href="https://www.facebook.com/profile.php?id=61588865060720" target="_blank" rel="noopener" class="vg-footer-link">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const leftDrawer = ref(false)

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
  { label: 'Policies', to: '/policies' }
]

const isNavActive = (to) => {
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(to + '/')
}
</script>

<style scoped>
.vg-header {
  position: sticky;
  top: 0;
  z-index: 2000;
  width: 100%;
  height: 96px;
  background-color: #ffffff;
}

.vg-header-inner {
  max-width: 1383px;
  height: 100%;
  margin: 0 auto;
  padding: 0 45px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.vg-logo-link {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.vg-header-logo {
  width: 208px;
  height: 67px;
  object-fit: contain;
}

.vg-nav {
  display: flex;
  align-items: center;
  gap: 28px;
}

.vg-nav-link {
  font-family: 'Inter', sans-serif;
  font-size: 15.33px;
  font-weight: 600;
  line-height: 21.46px;
  color: #0b2d4b;
  text-decoration: none;
  padding: 2px 0;
  transition: opacity 0.15s ease;
}

.vg-nav-link:hover {
  opacity: 0.75;
}

.vg-nav-link.active {
  color: #17324a;
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 1.5px;
}

.vg-header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.vg-header-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 208px;
  height: 54px;
  background-color: #ffffff;
  color: #123f68;
  border: 1px solid rgba(18, 63, 104, 0.57);
  border-radius: 43.8px;
  box-shadow: 0px 1.1px 5.48px 0px rgba(0, 0, 0, 0.6);
  font-family: 'Inter', sans-serif;
  font-size: 17.52px;
  font-weight: 800;
  text-decoration: none;
  transition: transform 0.15s ease, background-color 0.15s ease;
}

.vg-header-cta:hover {
  transform: translateY(-1px);
  background-color: #f8f6f0;
}

.vg-mobile-menu-btn {
  display: none;
  background: transparent;
  border: none;
  color: #0b2d4b;
  cursor: pointer;
  padding: 6px;
}

/* Mobile Drawer */
:deep(.bg-navy-drawer) {
  background-color: #123f68 !important;
  color: #ffffff;
}

.vg-drawer-inner {
  padding: 20px 24px;
  background-color: #123f68;
  min-height: 100%;
}

.vg-drawer-top {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 16px;
}

.vg-drawer-close {
  background: transparent;
  border: none;
  color: #ffffff;
  cursor: pointer;
}

.vg-drawer-links {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.vg-drawer-link {
  font-family: 'Inter', sans-serif;
  font-size: 18px;
  font-weight: 500;
  color: #ffffff;
  padding: 8px 0;
}

.vg-drawer-link.active {
  color: #f6c944;
  font-weight: 700;
}

.vg-drawer-cta {
  margin-top: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 20px;
  background-color: #f6c944;
  color: #123f68;
  border-radius: 43.8px;
  font-weight: 800;
  font-size: 16px;
}

/* Footer */
.vg-footer {
  background-color: #123f68;
  color: #ffffff;
  width: 100%;
}

.vg-footer-inner {
  max-width: 1383px;
  margin: 0 auto;
  padding: 58px 63px 44px;
}

.vg-footer-top {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 40px;
  align-items: start;
}

.vg-footer-logo {
  width: 235px;
  height: 81px;
  object-fit: contain;
  margin-bottom: 10px;
}

.vg-footer-sub {
  font-size: 16.43px;
  line-height: 26.28px;
  color: #ffffff;
  margin: 0 0 4px;
}

.vg-footer-tagline {
  font-size: 19.66px;
  line-height: 31.46px;
  color: #ffffff;
  margin: 0;
}

.vg-footer-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 8px;
}

.vg-footer-heading {
  font-size: 16.43px;
  font-weight: 600;
  line-height: 26.28px;
  color: #f6c944;
  margin: 0 0 10px;
}

.vg-footer-link,
.vg-footer-text {
  font-size: 13.14px;
  font-weight: 400;
  line-height: 21.02px;
  color: #ffffff;
  margin: 0;
  text-decoration: none;
}

.vg-footer-link:hover {
  color: #f6c944;
}

.vg-footer-divider {
  width: 100%;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.3);
  margin: 68px 0 16px;
}

.vg-footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
}

.vg-footer-copy {
  font-size: 13.14px;
  line-height: 21.02px;
  color: #ffffff;
  margin: 0;
}

.vg-footer-bottom-links {
  display: flex;
  align-items: center;
  gap: 56px;
}

@media (max-width: 1024px) {
  .vg-header-inner {
    padding: 0 24px;
  }
  .vg-nav {
    gap: 18px;
  }
  .vg-header-cta {
    width: 175px;
    height: 46px;
    font-size: 15px;
  }
  .vg-footer-inner {
    padding: 48px 28px 36px;
  }
  .vg-footer-top {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 860px) {
  .vg-nav,
  .vg-header-cta {
    display: none;
  }
  .vg-mobile-menu-btn {
    display: inline-flex;
  }
  .vg-header {
    height: 76px;
  }
  .vg-header-logo {
    width: 156px;
    height: 50px;
  }
}

@media (max-width: 600px) {
  .vg-footer-top {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .vg-footer-bottom-links {
    gap: 24px;
  }
}
</style>
