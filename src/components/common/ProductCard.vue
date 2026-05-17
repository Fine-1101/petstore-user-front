<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { formatPrice, parseProductDescription, getFullImageUrl } from '@/utils/format'
import { Goods } from '@element-plus/icons-vue'

const props = defineProps<{
  product: any
}>()

const productLink = computed(() => ({
  name: 'product-detail',
  params: { id: props.product.productId }
}))

const descriptionData = computed(() => parseProductDescription(props.product.description || ''))
</script>

<template>
  <RouterLink :to="productLink" class="product-card">
    <div class="product-image">
      <img v-if="descriptionData.image" :src="getFullImageUrl(descriptionData.image)" :alt="product.name" @error="($event.target as HTMLImageElement).style.display = 'none'">
      <el-icon v-else :size="60"><Goods /></el-icon>
    </div>
    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-desc">{{ descriptionData.text }}</p>
    </div>
  </RouterLink>
</template>

<style lang="scss" scoped>
.product-card {
  display: block;
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  overflow: hidden;
  transition: all 0.3s;

  &:hover {
    border-color: #409eff;
    box-shadow: 0 2px 12px rgba(64, 158, 255, 0.2);
    transform: translateY(-2px);
  }
}

.product-image {
  height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f7fa;
  color: #c0c4cc;
  overflow: hidden;

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
}

.product-info {
  padding: 15px;
}

.product-name {
  font-size: 18px;
  color: #303133;
  margin-bottom: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-desc {
  font-size: 15px;
  color: #909399;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  height: 40px;
}
</style>