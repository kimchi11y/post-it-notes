import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import Home from './routes/Home.vue'
import SendLetter from './routes/SendLetter.vue'
import Board from './routes/Board.vue'
const routes = [
  { path: '/', component: Home },
  { path: '/send-letter', component: SendLetter },
  { path: '/board', component: Board }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

createApp(App).use(router).mount('#app')
