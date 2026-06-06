import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const routes: RouteRecordRaw[] = [
    {
        path:      '/',
        redirect:  '/login'
    },
    {
        path:      '/login',
        name:      'login',
        component: () => import('@/views/auth/loginView.vue'),
        meta: { requiresGuest: true }
    },
    {
        path:      '/dashboard',
        name:      'dashboard',
        component: () => import('../views/DashboardView.vue'),
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path:      '/mi-cuadro',
        name:      'mi-cuadro',
        component: () => import('../views/MiCuadroView.vue'),
        meta: { requiresAuth: true }
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to, _from, next) => {
    const authStore = useAuthStore()

    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        next('/login')
    } else if (to.meta.requiresGuest && authStore.isAuthenticated) {
        next(authStore.isAdmin ? '/dashboard' : '/mi-cuadro')
    } else {
        next()
    }
})

export default router