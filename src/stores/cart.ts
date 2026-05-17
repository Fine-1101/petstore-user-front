import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  getCart,
  addToCart as apiAddToCart,
  updateCartItem as apiUpdateCartItem,
  removeCartItem as apiRemoveCartItem,
  clearCart as apiClearCart
} from '@/api/cart'

export const useCartStore = defineStore('cart', () => {
  const cartItems = ref<any[]>([])
  const subTotal = ref<number>(0)

  const itemCount = computed(() => {
    return cartItems.value.reduce((sum: number, item: any) => sum + item.quantity, 0)
  })

  async function fetchCart() {
    try {
      const cartData: any = await getCart()
      cartItems.value = cartData.cartItemList || []
      subTotal.value = cartData.subTotal || 0
    } catch (error) {
      console.error('Failed to fetch cart:', error)
    }
  }

  async function addToCart(itemId: string, quantity: number) {
    await apiAddToCart({ itemId, quantity })
    await fetchCart()
  }

  async function updateCartItem(itemId: string, quantity: number) {
    await apiUpdateCartItem(itemId, quantity)
    await fetchCart()
  }

  async function removeCartItem(itemId: string) {
    await apiRemoveCartItem(itemId)
    await fetchCart()
  }

  async function clearCart() {
    await apiClearCart()
    cartItems.value = []
    subTotal.value = 0
  }

  return {
    cartItems,
    subTotal,
    itemCount,
    fetchCart,
    addToCart,
    updateCartItem,
    removeCartItem,
    clearCart
  }
})