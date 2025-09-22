import { createRouter, createWebHistory } from 'vue-router'
import Calificaciones from '@/views/Calificaciones.vue'
import Registro from '@/views/Registro.vue'

const routes = [
  { path: '/', name: 'Calificaciones', component: Calificaciones },
  { path: '/registro', name: 'Registro', component: Registro }
]

const router = createRouter({ history: createWebHistory(), routes })
export default router
