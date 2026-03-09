import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import Dashboard from './pages/Dashboard.vue'
import Orders    from './pages/Orders.vue'
import Products  from './pages/Products.vue'
import Analytics from './pages/Analytics.vue'
import Customers from './pages/Customers.vue'
import Settings  from './pages/Settings.vue'



const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/dashboard' },
    { path: '/dashboard', component: Dashboard },
    { path: '/orders',    component: Orders      },
    { path: '/products',  component: Products    },
    { path: '/customers',  component: Customers   },
    { path: '/analytics',  component: Analytics   },
    { path: '/settings',  component: Settings  },

  ]
})

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')