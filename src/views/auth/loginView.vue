<script setup lang="ts">
import { ref, reactive, computed }  from 'vue'
import { useRouter }      from 'vue-router'
import { useAuthStore }   from '@/stores/authStore'
import type { LoginCredentials } from '@/types/auth'

// ─── Instancias ───────────────────────────────
const router    = useRouter()
const authStore = useAuthStore()

// ─── Estado del formulario ────────────────────
const form = reactive<LoginCredentials>({
//                    ↑
//   le decimos que form debe tener la
//   forma de LoginCredentials
//   { email: string, password: string }
    email:    '',
    password: ''
})

const errorMessage  = ref<string>('')
const showPassword  = ref<boolean>(false)
// some stores may not expose a typed `loading` prop; guard with `any`
const isLoading = computed(() => (authStore as any).loading ?? false)

// ─── Lógica ───────────────────────────────────
async function handleLogin(): Promise<void> {
    errorMessage.value = ''

    const result = await authStore.login(form)

    if (result.success) {
        // redirige según el rol del usuario
        if (authStore.isAdmin) {
            router.push('/dashboard')
        } else {
            router.push('/mi-cuadro')
        }
    } else {
        errorMessage.value = result.message ?? 'Error al iniciar sesión'
    }
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">

      <!-- encabezado -->
      <div class="login-header">
        <div class="logo">💠</div>
        <h1>Mi Cuadro</h1>
        <p>Inicia sesión para continuar</p>
      </div>

      <!-- error -->
      <Transition name="fade">
        <div v-if="errorMessage" class="alert-error">
          ⚠️ {{ errorMessage }}
        </div>
      </Transition>

      <!-- formulario -->
      <form @submit.prevent="handleLogin">

        <!-- email -->
        <div class="field">
          <label for="email">Correo electrónico</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            placeholder="tucorreo@gmail.com"
            autocomplete="email"
            required
          />
        </div>

        <!-- contraseña -->
        <div class="field">
          <label for="password">Contraseña</label>
          <div class="input-group">
            <input
              id="password"
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••"
              autocomplete="current-password"
              required
            />
            <button
              type="button"
              class="btn-eye"
              @click="showPassword = !showPassword"
              :aria-label="showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'"
            >
              {{ showPassword ? '🙈' : '👁️' }}
            </button>
          </div>
        </div>

        <!-- botón -->
        <button
          type="submit"
          class="btn-login"
          :disabled="isLoading"
        >
          <span v-if="isLoading">Ingresando...</span>
          <span v-else>Ingresar</span>
        </button>

      </form>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #F1EFE8;
}

.login-card {
  background: white;
  border-radius: 16px;
  border: 0.5px solid #D3D1C7;
  padding: 2rem;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.06);
}

.login-header {
  text-align: center;
  margin-bottom: 1.5rem;
}

.logo {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.login-header h1 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #3C3489;
  margin-bottom: 0.25rem;
}

.login-header p {
  font-size: 0.875rem;
  color: #5F5E5A;
}

.alert-error {
  background: #FAEEDA;
  border: 0.5px solid #FAC775;
  color: #633806;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 0.875rem;
  margin-bottom: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 1rem;
}

.field label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #1A1A1A;
}

.field input {
  padding: 10px 12px;
  border: 0.5px solid #D3D1C7;
  border-radius: 8px;
  font-size: 0.875rem;
  outline: none;
  transition: border-color 0.15s;
  width: 100%;
}

.field input:focus {
  border-color: #534AB7;
}

.input-group {
  display: flex;
  gap: 8px;
}

.btn-eye {
  background: #F1EFE8;
  border: 0.5px solid #D3D1C7;
  border-radius: 8px;
  padding: 0 12px;
  cursor: pointer;
  font-size: 1rem;
  flex-shrink: 0;
}

.btn-login {
  width: 100%;
  background: #534AB7;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  margin-top: 0.5rem;
  transition: background 0.15s;
}

.btn-login:hover:not(:disabled) {
  background: #3C3489;
}

.btn-login:disabled {
  background: #AFA9EC;
  cursor: not-allowed;
}

/* animación del error */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>