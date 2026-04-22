import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FeaturesView from '../views/FeaturesView.vue'
import SolutionsView from '../views/SolutionsView.vue'
import PricingView from '../views/PricingView.vue'
import ContactView from '../views/ContactView.vue'
import LoginView from '../views/LoginView.vue'

// Internal App Views
import MainLayout from '../components/layout/MainLayout.vue'
import WorkbenchView from '../views/WorkbenchView.vue'
import MedicalView from '../views/MedicalView.vue'
import InventoryView from '../views/InventoryView.vue'
import CustomerView from '../views/CustomerView.vue'
import StatsView from '../views/StatsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // Public Pages
    {
      path: '/website',
      name: 'home',
      component: HomeView
    },
    {
      path: '/',
      redirect: '/workbench'
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/features',
      name: 'features',
      component: FeaturesView
    },
    {
      path: '/solutions',
      name: 'solutions',
      component: SolutionsView
    },
    {
      path: '/pricing',
      name: 'pricing',
      component: PricingView
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactView
    },
    
    // Internal App Pages (Wrapped in MainLayout)
    {
      path: '/',
      component: MainLayout,
      children: [
        {
          path: 'workbench',
          name: 'workbench',
          component: WorkbenchView
        },
        {
          path: 'medical',
          name: 'medical',
          component: MedicalView,
          children: [
            {
              path: 'appointments',
              name: 'all-appointments',
              component: () => import('../views/AllAppointmentsView.vue')
            }
          ]
        },
        {
          path: 'inventory',
          name: 'inventory',
          component: InventoryView
        },
        {
          path: 'customer',
          name: 'customer',
          component: CustomerView
        },
        {
          path: 'stats',
          name: 'stats',
          component: StatsView
        }
      ]
    }
  ],
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

export default router
