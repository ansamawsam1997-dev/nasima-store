import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  {
    path: '/',
    component: () => import('@/components/layout/CustomerLayout.vue'),
    children: [
      { path: '',                  name: 'home',          component: () => import('@/views/customer/HomeView.vue') },
      { path: 'products',          name: 'products',      component: () => import('@/views/customer/ProductsView.vue') },
      { path: 'product/:id',       name: 'product',       component: () => import('@/views/customer/ProductDetailsView.vue') },
      { path: 'cart',              name: 'cart',          component: () => import('@/views/customer/CartView.vue') },
      { path: 'checkout',          name: 'checkout',      component: () => import('@/views/customer/CheckoutView.vue') },
      { path: 'order-confirm/:orderNumber', name: 'order-confirm', component: () => import('@/views/customer/OrderConfirmView.vue') },
      { path: 'track',             name: 'track',         component: () => import('@/views/customer/TrackOrderView.vue') },
      { path: 'offers',            name: 'offers',        component: () => import('@/views/customer/OffersView.vue') },
      { path: 'about',             name: 'about',         component: () => import('@/views/customer/AboutView.vue') },
      { path: 'contact',           name: 'contact',       component: () => import('@/views/customer/ContactView.vue') },
    ],
  },
  // ===== صاحب المتجر =====
  {
    path: '/store/login',
    name: 'store-login',
    component: () => import('@/views/store/LoginView.vue'),
  },
  {
    path: '/store',
    component: () => import('@/components/layout/AdminLayout.vue'),
    meta: { requiresAuth: true, role: 'store' },
    children: [
      { path: '',          name: 'store-dashboard', component: () => import('@/views/store/DashboardView.vue') },
      { path: 'products',  name: 'store-products',  component: () => import('@/views/store/ProductsView.vue') },
      { path: 'orders',    name: 'store-orders',    component: () => import('@/views/store/OrdersView.vue') },
      { path: 'offers',    name: 'store-offers',    component: () => import('@/views/store/OffersView.vue') },
      { path: 'settings',  name: 'store-settings',  component: () => import('@/views/store/SettingsView.vue') },
    ],
  },
  // ===== المشرف =====
  {
    path: '/admin/login',
    name: 'admin-login',
    component: () => import('@/views/admin/LoginView.vue'),
  },
  {
    path: '/admin',
    component: () => import('@/components/layout/AdminLayout.vue'),
    meta: { requiresAuth: true, role: 'admin' },
    children: [
      { path: '',          name: 'admin-dashboard', component: () => import('@/views/admin/DashboardView.vue') },
      { path: 'products',  name: 'admin-products',  component: () => import('@/views/admin/ProductsReviewView.vue') },
      { path: 'orders',    name: 'admin-orders',    component: () => import('@/views/admin/OrdersView.vue') },
      { path: 'cities',    name: 'admin-cities',    component: () => import('@/views/admin/CitiesView.vue') },
      { path: 'settings',  name: 'admin-settings',  component: () => import('@/views/admin/SettingsView.vue') },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    const loginName = to.meta.role === 'admin' ? 'admin-login' : 'store-login'
    return next({ name: loginName })
  }
  if (to.meta.role && auth.user?.role !== to.meta.role) {
    return next({ name: 'home' })
  }
  next()
})

export default router
