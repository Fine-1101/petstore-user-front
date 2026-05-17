<script setup lang="ts">
import { computed } from 'vue'
import ProductCard from '@/components/common/ProductCard.vue'
import type { Product } from '@/api/product'
import { Loading } from '@element-plus/icons-vue'

const props = defineProps<{
  products: Product[]
  loading?: boolean
}>()
</script>

<template>
  <div class="product-list">
    <div v-if="loading" class="loading-wrapper">
      <el-icon class="is-loading" :size="40"><Loading /></el-icon>
      <p>加载中...</p>
    </div>
    <template v-else>
      <div v-if="products.length === 0" class="empty-wrapper">
        <el-empty description="暂无商品" />
      </div>
      <div v-else class="product-grid">
        <ProductCard v-for="product in products" :key="product.productId" :product="product" />
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.product-list {
  flex: 1;
}

.loading-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
  color: #909399;

  .el-icon {
    margin-bottom: 10px;
    animation: rotate 1s linear infinite;
  }
}

.empty-wrapper {
  padding: 60px 0;
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 4px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

@media (max-width: 1200px) {
  .product-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .product-grid {
    grid-template-columns: 1fr;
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