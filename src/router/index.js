import { createRouter, createWebHashHistory } from 'vue-router'
import MainLayout from 'layouts/MainLayout.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', component: () => import('pages/Home.vue') },
      { path: 'services', component: () => import('pages/Services.vue') },
      { path: 'services/house-removals', component: () => import('pages/ServiceHouseRemovals.vue') },
      { path: 'services/packing-services', component: () => import('pages/ServicePackingServices.vue') },
      { path: 'services/man-van', component: () => import('pages/ServiceManVan.vue') },
      { path: 'services/long-distance', component: () => import('pages/ServiceLongDistance.vue') },
      { path: 'about', component: () => import('pages/About.vue') },
      { path: 'reviews', component: () => import('pages/Reviews.vue') },
      { path: 'gallery', component: () => import('pages/Gallery.vue') },
      { path: 'contact', component: () => import('pages/Contact.vue') },
      { path: 'policies', component: () => import('pages/Policies.vue') },
      // Reference Wix route aliases
      { path: 'blank', redirect: '/services' },
      { path: 'blank-1', redirect: '/about' },
      { path: 'blank-2', redirect: '/reviews' },
      { path: 'blank-3', redirect: '/contact' },
      { path: 'blank-4', redirect: '/policies' },
      { path: 'blank-5', redirect: '/services/house-removals' },
      { path: 'packing-services-london', redirect: '/services/packing-services' },
      { path: 'blank-6', redirect: '/gallery' },
      { path: 'blank-7', redirect: '/services/man-van' },
      { path: 'blank-8', redirect: '/services/long-distance' }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(process.env.VUE_ROUTER_BASE),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, top: 96 }
    return { top: 0 }
  }
})

export default router
