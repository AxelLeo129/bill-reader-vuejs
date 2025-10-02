import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import NotFound from '../pages/not-found.vue'
import Login from '../pages/login.vue'
import Register from '../pages/register.vue'
import Home from '../pages/home.vue'
import Admin from '../pages/admin.vue'
import Zendesk from '../pages/zendesk.vue'
import AgeVisaGate from '../pages/AgeVisaGate.vue'
import ResetPassword from '../pages/reset-password.vue'
import Qa from '../pages/qa.vue'
import Landing from '../pages/landing.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/home' },
  { path: '/tellevaamonaco', name: 'tellevaamonaco', component: Login },
  { path: '/reset-password', name: 'reset-password', component: ResetPassword },
  { path: '/register', name: 'register', component: Register },
  { path: '/gate', name: '/gate', component: AgeVisaGate },
  { path: '/terms', name: 'terms', component: () => import('../pages/terms.vue') },
  {
    path: '/home',
    name: 'home',
    component: Home,
    meta: { requiresAuth: true, roles: ['Client'] }
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: Admin,
    meta: { requiresAuth: true, roles: ['Admin'] }
  },
  {
    path: '/zendesk',
    name: 'zendesk',
    component: Zendesk,
    meta: { requiresAuth: true, roles: ['Community Manager'] }
  },
  { path: '/qa', name: 'qa', component: Qa },
  { path: '/landing', name: 'landing', component: Landing },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 🔐 Middleware de autenticación
router.beforeEach(async (to, from, next) => {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('role')


  if (!token && (to.path === '/tellevaamonaco' || to.path === '/register')) {
    const passedGate = localStorage.getItem('passedAgeGate') === 'true'
    const hasVisa = localStorage.getItem('hasVisa') === 'true'

    if (!passedGate || !hasVisa) {
      return next('/gate')
    }
  }
  const roleRedirects: Record<string, string> = {
    'Client': '/home',
    'Admin': '/dashboard',
    'Community Manager': '/zendesk'
  }

  // Ruta requiere autenticación
  if (to.meta.requiresAuth) {
    if (!token) {
      return next('/tellevaamonaco')
    }

    // Si el rol del usuario no está permitido para esta ruta
    if (to.meta.roles && !(to.meta.roles as string[]).includes(role || '')) {
      // Redirigir según el rol
      return next(roleRedirects[role || ''] || '/unauthorized')
    }
  }

  // Si está autenticado e intenta ir a login o register, redirigir según su rol
  if (token && (to.path === '/tellevaamonaco' || to.path === '/register')) {
    return next(roleRedirects[role || ''] || '/home')
  }



  next()
})

export default router
