<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useProductStore } from '@/stores/product'
import ProductCard from '@/components/common/ProductCard.vue'
import SearchBox from '@/components/business/SearchBox.vue'
import { Goods, ArrowRight, Loading } from '@element-plus/icons-vue'

const productStore = useProductStore()

const featuredProducts = computed(() => productStore.products.slice(0, 8))
const loading = computed(() => productStore.loading)

onMounted(() => {
  productStore.fetchProducts()
  productStore.fetchCategories()
})
</script>

<template>
  <div class="home-page">
    <section class="hero-section">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">欢迎来到 MyPetStore</h1>
          <p class="hero-subtitle">为您的宠物提供最优质的产品和服务</p>
          <SearchBox />
        </div>
      </div>
    </section>

    <section class="categories-section">
      <div class="container">
        <h2 class="section-title">热门分类</h2>
        <div class="category-grid">
          <RouterLink
            v-for="category in productStore.categories"
            :key="category.categoryId"
            :to="{ name: 'products', query: { categoryId: category.categoryId } }"
            class="category-card"
          >
            <el-icon :size="48"><Goods /></el-icon>
            <span class="category-name">{{ category.name }}</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="products-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">推荐商品</h2>
          <RouterLink to="/products" class="more-link">
            查看更多
            <el-icon><ArrowRight /></el-icon>
          </RouterLink>
        </div>

        <div v-if="loading" class="loading-wrapper">
          <el-icon class="is-loading" :size="40"><Loading /></el-icon>
        </div>
        <div v-else class="product-grid">
          <ProductCard v-for="product in featuredProducts" :key="product.productId" :product="product" />
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 80px 0;
  color: #fff;
  text-align: center;
}

.hero-title {
  font-size: 44px;
  font-weight: bold;
  margin-bottom: 15px;
}

.hero-subtitle {
  font-size: 20px;
  opacity: 0.9;
  margin-bottom: 30px;
}

.section-title {
  font-size: 30px;
  color: #303133;
  margin-bottom: 30px;
  text-align: center;
}

.categories-section {
  padding: 60px 0;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}

.category-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px 20px;
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  color: #606266;
  transition: all 0.3s;

  &:hover {
    border-color: #409eff;
    color: #409eff;
    transform: translateY(-3px);
    box-shadow: 0 4px 12px rgba(64, 158, 255, 0.2);
  }

  .category-name {
    margin-top: 15px;
    font-size: 18px;
    font-weight: 500;
  }
}

.products-section {
  padding: 40px 0 60px;
}

.section-header {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 30px;
  position: relative;

  .section-title {
    margin-bottom: 0;
    text-align: center;
  }

  .more-link {
    position: absolute;
    right: 0;
  }
}

.more-link {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #409eff;
  font-size: 16px;

  &:hover {
    text-decoration: underline;
  }
}

.loading-wrapper {
  display: flex;
  justify-content: center;
  padding: 60px 0;

  .el-icon {
    animation: rotate 1s linear infinite;
  }
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.features-section {
  background: #f5f7fa;
  padding: 60px 0;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
}

.feature-item {
  text-align: center;

  .feature-icon {
    color: #409eff;
    margin-bottom: 15px;
  }

  h3 {
    font-size: 20px;
    color: #303133;
    margin-bottom: 8px;
  }

  p {
    font-size: 16px;
    color: #909399;
  }
}

@media (max-width: 1024px) {
  .category-grid,
  .product-grid,
  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .category-grid,
  .product-grid,
  .feature-grid {
    grid-template-columns: 1fr;
  }

  .hero-title {
    font-size: 30px;
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>