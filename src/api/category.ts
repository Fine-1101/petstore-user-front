import request from './request'

export interface Category {
  categoryId: string
  name: string
  description: string
}

export function getCategories() {
  return request<Category[]>({
    url: '/categories',
    method: 'get'
  })
}

export function getCategoryById(categoryId: string) {
  return request<Category>({
    url: `/categories/${categoryId}`,
    method: 'get'
  })
}