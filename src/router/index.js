import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from 'layouts/MainLayout.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', component: () => import('pages/Home.vue') },
      { path: 'services', component: () => import('pages/Services.vue') },
      { path: 'about', component: () => import('pages/About.vue') },
      { path: 'reviews', component: () => import('pages/Reviews.vue') },
      { path: 'contact', component: () => import('pages/Contact.vue') },
      { path: 'policies', component: () => import('pages/Policies.vue') }
    ]
  }
]

const router = createRouter({ history: createWebHistory(), routes })
export default router
