import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import MegaMenuPage from '@/pages/MegaMenuPage.vue'
import ServicesPage from '@/pages/ServicesPage.vue'
import ServiceDetail from '@/pages/ServiceDetail.vue'
import PopularListPage from '@/pages/PopularListPage.vue'
import PopularDetail from '@/pages/PopularDetail.vue'
import NewsListPage from '@/pages/NewsListPage.vue'
import NewsDetail from '@/pages/NewsDetail.vue'
import FooterPage from '@/pages/FooterPage.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/services/:category?', name: 'services', component: ServicesPage },
  { path: '/service/:id', name: 'service-detail', component: ServiceDetail },
  { path: '/news', name: 'news-list', component: NewsListPage },
  { path: '/news/:id', name: 'news-detail', component: NewsDetail },
  { path: '/popular', name: 'popular', component: PopularListPage },
  { path: '/popular/:id', name: 'popular-detail', component: PopularDetail },
  { path: '/footer/:section/:slug', name: 'footer-page', component: FooterPage },
  {
    path: '/:section/:category/:slug',
    name: 'mega-menu-page',
    component: MegaMenuPage,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

export default router
