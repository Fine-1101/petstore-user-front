import request from './request'

export interface Product {
  productId: string
  categoryId: string
  name: string
  description: string
}

export function getProducts(params?: { categoryId?: string }) {
  return request<Product[]>({
    url: '/products',
    method: 'get',
    params
  })
}

export function getProductById(productId: string) {
  return request<Product>({
    url: `/products/${productId}`,
    method: 'get'
  })
}

export function searchProducts(keyword: string) {
  return request<Product[]>({
    url: '/products/search',
    method: 'get',
    params: { keyword }
  })
}