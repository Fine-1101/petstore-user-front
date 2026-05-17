import request from './request'

export interface Item {
  itemId: string
  productId: string
  productName: string
  listPrice: number
  unitCost: number
  status: string
  attr1: string | null
  attr2: string | null
  attr3: string | null
  attr4: string | null
  attr5: string | null
  quantity: number
  inStock: boolean
}

export function getItemById(itemId: string) {
  return request<Item>({
    url: `/items/${itemId}`,
    method: 'get'
  })
}

export function getProductItems(productId: string) {
  return request<Item[]>({
    url: `/products/${productId}/items`,
    method: 'get'
  })
}

export function checkStock(itemId: string) {
  return request<{ itemId: string; quantity: number; inStock: boolean }>({
    url: `/items/${itemId}/stock`,
    method: 'get'
  })
}