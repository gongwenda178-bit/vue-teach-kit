import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: '作品列表' },
  },
  {
    // 懒加载：只有进到画廊页才会去下载这块代码
    path: '/gallery',
    name: 'gallery',
    component: () => import('../views/GalleryView.vue'),
    meta: { title: '画廊' },
  },
  {
    path: '/game/:id',
    name: 'detail',
    component: () => import('../views/DetailView.vue'),
    props: true,
    meta: { title: '作品详情' },
  },
  {
    // 兜底：乱输地址回首页
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  // 切换路由时回到顶部；浏览器前进/后退则还原原来的滚动位置
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 }
  },
})

// 用路由 meta 动态改标签页标题
router.afterEach((to) => {
  document.title = to.meta.title
    ? `${to.meta.title} · Galgame 图鉴`
    : 'Galgame 图鉴 · 视觉小说作品介绍'
})

export default router
