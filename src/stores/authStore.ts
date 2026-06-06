import { defineStore }  from 'pinia'
import { ref, computed } from 'vue'
import {apiAuth}       from '@/api/auth'
import type {
    User,
    LoginCredentials,
    RegisterCredentials,
    LoginResult
} from '@/types/auth'

export const useAuthStore = defineStore('auth', () => {

    // ─── Estado ───────────────────────────────
    const user  = ref<User | null>(null)
    //                 ↑
    //    le decimos que user puede ser
    //    un objeto User o null

    const token = ref<string | null>(localStorage.getItem('token'))
    //                  ↑
    //    puede ser string o null

    // ─── Computed ─────────────────────────────
    const isAuthenticated = computed<boolean>(() => !!token.value)

    const isAdmin = computed<boolean>(() =>
        user.value?.role === 'admin' ||
        user.value?.role === 'super_admin'
    )

    const isParticipante = computed<boolean>(() =>
        user.value?.role === 'participante'
    )

    // ─── Acciones ─────────────────────────────
    async function login(credentials: LoginCredentials): Promise<LoginResult> {
    //                                                   ↑
    //                                    devuelve una promesa de LoginResult
        try {
            const response = await apiAuth.login(credentials)

            token.value = response.data.token
            user.value  = response.data.user
            localStorage.setItem('token', response.data.token)

            return { success: true }

        } catch (error: any) {
            return {
                success: false,
                message: error.response?.data?.message || 'Error al iniciar sesión'
            }
        }
    }

    async function register(data: RegisterCredentials): Promise<LoginResult> {
        try {
            const response = await apiAuth.register(data)

            token.value = response.data.token
            user.value  = response.data.user
            localStorage.setItem('token', response.data.token)

            return { success: true }

        } catch (error: any) {
            return {
                success: false,
                message: error.response?.data?.message || 'Error al registrarse'
            }
        }
    }

    async function logout(): Promise<void> {
        try {
            await apiAuth.logout()
        } catch {
            // aunque falle limpiamos igual
        } finally {
            user.value  = null
            token.value = null
            localStorage.removeItem('token')
        }
    }

    async function fetchUser(): Promise<void> {
        try {
            const response = await apiAuth.me()
            user.value = response.data.user
        } catch {
            await logout()
        }
    }

    return {
        user,
        token,
        isAuthenticated,
        isAdmin,
        isParticipante,
        login,
        register,
        logout,
        fetchUser,
    }
})