import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import './style.css'
import App from './App.vue'
import ResourcesView from './views/ResourcesView.vue'
import OrdersView from './views/OrdersView.vue'
import ShiftsView from './views/ShiftsView.vue'
import CapacityView from './views/CapacityView.vue'



const routes = [
    { path: '/', redirect: '/resources'},
    { path: '/resources/:scheduleId?', component: ResourcesView, meta: { hasKpiPanel: true } },
    { path: '/orders/:scheduleId?', component: OrdersView, meta: { hasKpiPanel: true } },
    { path: '/capacity/:scheduleId?', component: CapacityView },
    { path: '/shifts/:scheduleId?', component: ShiftsView }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to, from) => {
  if (from.matched.length === 0 && to.params.scheduleId) {
    const section = to.path.split('/')[1] || 'resources'
    return `/${section}`
  }
})

createApp(App).use(router).mount('#app')
