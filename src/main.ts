import { createApp }    from 'vue'
import { createPinia }  from 'pinia'

import App    from './App.vue'
import router from './router'

 // o puedes borrarlo si no lo usas

const app = createApp(App)

app.use(createPinia())  // ← primero Pinia
app.use(router)         // ← luego Router

app.mount('#app')
//          ↑
//   monta la app en el div id="app"
//   que está en index.html