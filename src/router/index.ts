import { createRouter, createWebHistory } from 'vue-router'
import SiteLayout from '../layouts/SiteLayout.vue'
import BlogLayout from '../layouts/BlogLayout.vue'
import HomeView from '../views/HomeView.vue'
import BlogView from '../views/BlogView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0, behavior: 'smooth' }
  },
  routes: [
    {
      path: '/',
      component: SiteLayout,
      children: [{ path: '', name: 'home', component: HomeView }]
    },
    {
      path: '/blog/',
      component: BlogLayout,
      children: [{ path: '', name: 'blog', component: BlogView }]
    },
    {
      path: '/index.php/380-2/',
      component: BlogLayout,
      children: [{ path: '', name: 'legacy-blog', component: BlogView }]
    },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
  ]
})

export default router
