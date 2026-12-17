import { createRouter, createWebHistory } from 'vue-router'
import InicioView from '../views/InicioView.vue'
import PersonajesView from '../views/PersonajesView.vue'
import AcercaDeView from '../views/AcercaDeView.vue'
import DetalleView from '../views/DetalleView.vue'

const routes = [
  { path: '/', name: 'inicio', component: InicioView },
  { path: '/personajes', name: 'personajes', component: PersonajesView },
  { path: '/acerca-de', name: 'acerca-de', component: AcercaDeView },
  { path: '/personajes/:id', name: 'detalle', component: DetalleView },
]

// Vite sirve index.html también al recargar una ruta de la aplicación.
export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})
