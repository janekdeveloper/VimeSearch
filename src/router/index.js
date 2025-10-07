import { createRouter, createWebHistory } from 'vue-router' 
import Home from '../views/Home.vue' 
import Player from '../views/Player.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/player/:nickname',
    name: 'Player',
    component: Player,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router;