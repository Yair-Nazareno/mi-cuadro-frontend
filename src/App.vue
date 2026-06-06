<script setup lang="ts">
import { onMounted }    from 'vue'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()

// cuando la app carga, verifica si hay token guardado
// y obtiene el usuario actual
onMounted(async () => {
//  ↑
//  onMounted se ejecuta cuando el componente
//  ya está visible en el navegador
//  es el momento ideal para cargar datos iniciales

    if (authStore.token) {
        await authStore.fetchUser()
        //     ↑
        //  si hay token guardado en localStorage
        //  busca el usuario en Laravel
        //  así si recargas la página no pierdes la sesión
    }
})
</script>

<template>
  <RouterView />
  <!--     ↑
       aquí Vue Router pinta la vista
       que corresponde a la URL actual
       
       /login      → LoginView.vue
       /dashboard  → DashboardView.vue
       /mi-cuadro  → MiCuadroView.vue
  -->
</template>

<style>
/* estilos globales — sin scoped */
/* aplican a toda la aplicación  */

* {
  box-sizing: border-box;
  margin:     0;
  padding:    0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont,
               'Segoe UI', Roboto, sans-serif;
  background:  #F1EFE8;
  color:       #1A1A1A;
}

/* quita el estilo por defecto de los links */
a {
  text-decoration: none;
  color: inherit;
}

/* quita el estilo por defecto de los botones */
button {
  font-family: inherit;
  cursor:      pointer;
}
</style>