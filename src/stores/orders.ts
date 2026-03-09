import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../services/api'

interface OrderItem {
  id: number
  productName: string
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

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref<Order[]>([])
  const total = ref(0)
  const page = ref(1)
  const size = ref(10)
  const loading = ref(false)

  async function fetchOrders() {
    loading.value = true
    try {
      const res = await api.get(`/orders/all?page=${page.value}&size=${size.value}`)
      orders.value = res.data
      total.value = res.data.length
    } catch (e) {
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  async function updateStatus(id: number, paymentStatus: string, fulfillmentStatus: string) {
    try {
      await api.put(`/orders/${id}/status`, { paymentStatus, fulfillmentStatus })
      await fetchOrders()
    } catch (e) {
      console.error(e)
    }
  }

  function nextPage() { page.value++; fetchOrders() }
  function prevPage() { if (page.value > 1) { page.value--; fetchOrders() } }

  return { orders, total, page, size, loading, fetchOrders, updateStatus, nextPage, prevPage }
})