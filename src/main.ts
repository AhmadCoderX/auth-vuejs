import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import { configure } from 'vee-validate'
import './style.css'
import App from './App.vue'

// Configure VeeValidate globally
configure({
  validateOnInput: false,
  validateOnChange: false,
  validateOnBlur: false,
  validateOnModelUpdate: false,
  bails: false
})

// Import auth pages
import LoginPage from './features/auth/pages/LoginPage.vue'
import SignupPage from './features/auth/pages/SignupPage.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: LoginPage },
  { path: '/signup', component: SignupPage },
  { path: '/forgot', component: () => import('./components/ForgotPassword.vue') },
  { path: '/dashboard', component: () => import('./components/Dashboard.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const pinia = createPinia()

const app = createApp(App)
app.use(pinia)
app.use(router)
app.mount('#app')
