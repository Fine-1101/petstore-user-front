<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '@/stores/product'
import CategoryMenu from '@/components/business/CategoryMenu.vue'
import ProductList from '@/components/business/ProductList.vue'
import SearchBox from '@/components/business/SearchBox.vue'

const route = useRoute()
const productStore = useProductStore()

const products = computed(() => productStore.products)
const loading = computed(() => productStore.loading)

const currentCategoryId = computed(() => route.query.categoryId as string | undefined)
const currentKeyword = computed(() => route.query.keyword as string | undefined)

watch(
  () => route.query,
  () => {
    fetchData()
  }
)

function fetchData() {
  if (currentKeyword.value) {
    productStore.search(currentKeyword.value)
  } else {
    productStore.fetchProducts(currentCategoryId.value)
  }
}

onMounted(() => {
  productStore.fetchCategories()
  fetchData()
})
</script>

<template>
  <div class="products-page">
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">
          <template v-if="currentKeyword">
            搜索结果: {{ currentKeyword }}
          </template>
          <template v-else-if="currentCategoryId">
            {{ productStore.currentCategory?.name || '商品列表' }}
          </template>
          <template v-else>
            全部商品
          </template>
        </h1>
      </div>

      <div class="search-section">
        <SearchBox />
      </div>

      <div class="products-layout">
        <aside class="products-sidebar">
          <CategoryMenu />
        </aside>

        <main class="products-main">
          <ProductList :products="products" :loading="loading" />
        </main>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.products-page {
  padding: 30px 0;
}

.page-header {
  margin-bottom: 20px;
}

.page-title {
  font-size: 26px;
  color: #303133;
}

.search-section {
  margin-bottom: 30px;
}

.products-layout {
  display: flex;
  gap: 30px;
}

.products-sidebar {
  width: 220px;
  flex-shrink: 0;
}

.products-main {
  flex: 1;
  min-width: 0;
}

@media (max-width: 768px) {
  .products-layout {
    flex-direction: column;
  }

  .products-sidebar {
    width: 100%;
  }
}
</style>