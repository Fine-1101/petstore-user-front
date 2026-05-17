import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getOrderList, getOrderDetail, createOrder } from '@/api/order'

export const useOrderStore = defineStore('order', () => {
  const orders = ref<any[]>([])
  const currentOrder = ref<any>(null)
  const loading = ref(false)

  async function fetchOrders() {
    loading.value = true
    try {
      const result: any = await getOrderList()
      orders.value = result || []
    } catch (error) {
      console.error('Failed to fetch orders:', error)
    } finally {
      loading.value = false
    }
  }

  async function fetchOrderDetail(orderId: number) {
    loading.value = true
    try {
      const result: any = await getOrderDetail(orderId)
      currentOrder.value = result
    } catch (error) {
      console.error('Failed to fetch order detail:', error)
    } finally {
      loading.value = false
    }
  }

  async function submitOrder(orderData: any) {
    loading.value = true
    try {
      const result: any = await createOrder(orderData)
      return result
    } catch (error) {
      console.error('Failed to create order:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  return {
    orders,
    currentOrder,
    loading,
    fetchOrders,
    fetchOrderDetail,
    submitOrder
  }
})