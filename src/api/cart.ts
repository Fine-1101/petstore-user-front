import request from './request'

export interface CartItem {
  itemId: string
  itemName: string
  productName: string
  productDescription?: string
  listPrice: number
  quantity: number
  total: number
}

export interface Cart {
  cartItemList: CartItem[]
  subTotal: number
}

export function getCart() {
  return request<Cart>({
    url: '/cart',
    method: 'get'
  })
}

export function addToCart(data: { itemId: string; quantity: number }) {
  return request({
    url: '/cart/items',
    method: 'post',
    data
  })
}

export function updateCartItem(itemId: string, quantity: number) {
  return request({
    url: `/cart/items/${itemId}`,
    method: 'put',
    data: { quantity }
  })
}

export function removeCartItem(itemId: string) {
  return request({
    url: `/cart/items/${itemId}`,
    method: 'delete'
  })
}

export function clearCart() {
  return request({
    url: '/cart',
    method: 'delete'
  })
}