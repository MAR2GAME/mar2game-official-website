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
    { path: '/index.php/', redirect: '/' },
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

// Pages cannot redirect by query string. Preserve campaign parameters and hashes.
router.beforeEach(to => {
  if (to.name !== 'home') return
  const query = { ...to.query }
  if (query.p !== '380' && query.page_id !== '380') return
  if (query.p === '380') delete query.p
  if (query.page_id === '380') delete query.page_id
  return { name: 'blog', query, hash: to.hash, replace: true }
})

export default router
