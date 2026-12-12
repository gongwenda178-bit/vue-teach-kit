import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import GalleryView from '../views/GalleryView.vue'
import DetailView from '../views/DetailView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/gallery', component: GalleryView },
    { path: '/game/:id', component: DetailView, props: true },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
