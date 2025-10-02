import { createRouter, createWebHistory } from 'vue-router'
import Admin from '@/components/Admin.vue'
import Home from '@/components/Home.vue'
import LogIn from '@/components/LogIn.vue'
import Orders from '@/components/Orders.vue'
import ProductDetails from '@/components/ProductDetails.vue'
import Products from '@/components/Products.vue'
import Profile from '@/components/Profile.vue'
import SignUp from '@/components/SignUp.vue'
import NavBar from '@/components/NavBar.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'home',
      path: '/',
      component: Home
    },
    {
      name: 'products',
      path: '/products',
      component: Products
    },
    {
      name: 'productdetails',
      path: '/productdetails',
      component: ProductDetails
    },
    {
      name: 'orders',
      path: '/orders',
      component: Orders
    },
    {
      name: 'admin',
      path: '/admin',
      component: Admin
    },
    {
      name: 'navbar',
      path: '/navbar',
      component: NavBar
    },
    {
      name: 'profile',
      path: '/profile',
      component: Profile
    },
    {
      name: 'signup',
      path: '/signup',
      component: SignUp
    },
    {
      name: 'login',
      path: '/login',
      component: LogIn
    },
  ],
})

export default router