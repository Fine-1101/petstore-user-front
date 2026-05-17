import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getProducts, getProductById, searchProducts } from '@/api/product'
import { getProductItems } from '@/api/item'
import { getCategories, getCategoryById } from '@/api/category'

export const useProductStore = defineStore('product', () => {
  const products = ref<any[]>([])
  const currentProduct = ref<any>(null)
  const productItems = ref<any[]>([])
  const categories = ref<any[]>([])
  const currentCategory = ref<any>(null)
  const loading = ref(false)

  async function fetchProducts(categoryId?: string) {
    loading.value = true
    try {
      const result: any = await getProducts({ categoryId })
      products.value = result || []
    } catch (error) {
      console.error('Failed to fetch products:', error)
    } finally {
      loading.value = false
    }
  }

  async function fetchProductById(productId: string) {
    loading.value = true
    try {
      const result: any = await getProductById(productId)
      currentProduct.value = result
    } catch (error) {
      console.error('Failed to fetch product:', error)
    } finally {
      loading.value = false
    }
  }

  async function fetchProductItems(productId: string) {
    try {
      const result: any = await getProductItems(productId)
      productItems.value = result || []
    } catch (error) {
      console.error('Failed to fetch product items:', error)
    }
  }

  async function fetchCategories() {
    try {
      const result: any = await getCategories()
      categories.value = result || []
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    }
  }

  async function fetchCategoryById(categoryId: string) {
    try {
      const result: any = await getCategoryById(categoryId)
      currentCategory.value = result
    } catch (error) {
      console.error('Failed to fetch category:', error)
    }
  }

  async function search(keyword: string) {
    loading.value = true
    try {
      const result: any = await searchProducts(keyword)
      products.value = result || []
    } catch (error) {
      console.error('Failed to search products:', error)
    } finally {
      loading.value = false
    }
  }

  return {
    products,
    currentProduct,
    productItems,
    categories,
    currentCategory,
    loading,
    fetchProducts,
    fetchProductById,
    fetchProductItems,
    fetchCategories,
    fetchCategoryById,
    search
  }
})