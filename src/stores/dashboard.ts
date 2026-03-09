import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../services/api'

// ✅ Interface pour typer les commandes
interface OrderItem {
  id: number
  productName: string
  productImage: string
  quantity: number
  unitPrice: number
  subtotal: number
}

interface Order {
  id: number
  userId: number
  userFirstName: string
  userLastName: string
  userEmail: string
  items: OrderItem[]
  totalAmount: number
  paymentStatus: string
  fulfillmentStatus: string
  createdAt: string
}

interface Stats {
  totalOrders: number
  totalProducts: number
  totalCustomers: number
  totalRevenue: number
}

export const useDashboardStore = defineStore('dashboard', () => {
  const stats = ref<Stats>({
    totalOrders: 0,
    totalProducts: 0,
    totalCustomers: 0,
    totalRevenue: 0
  })

  const recentOrders = ref<Order[]>([])  // ✅ typé correctement
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchStats() {
    loading.value = true
    error.value = null
    try {
      const res = await api.get('/admin/dashboard')
      stats.value = res.data
    } catch (e) {
      error.value = 'Erreur lors du chargement des stats'
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  async function fetchRecentOrders() {
    try {
      const res = await api.get('/orders/all?page=1&size=5')
      recentOrders.value = res.data
    } catch (e) {
      console.error(e)
    }
  }

  return { stats, recentOrders, loading, error, fetchStats, fetchRecentOrders }
})