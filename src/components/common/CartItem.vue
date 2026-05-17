<script setup lang="ts">
import { computed } from 'vue'
import { formatPrice, parseProductDescription, getFullImageUrl } from '@/utils/format'
import { Goods } from '@element-plus/icons-vue'
import { useProductStore } from '@/stores/product'

const props = defineProps<{
  item: any
}>()

const emit = defineEmits<{
  update: [itemId: string, quantity: number]
  remove: [itemId: string]
}>()

const productStore = useProductStore()

const total = computed(() => props.item.listPrice * props.item.quantity)

const descriptionData = computed(() => {
  // 首先尝试从购物车项本身获取描述
  const cartDesc = props.item.productDescription || props.item.description || ''
  if (cartDesc) {
    return parseProductDescription(cartDesc)
  }
  
  // 如果购物车项没有描述，尝试从商品列表中查找
  const product = productStore.products.find(p => p.name === props.item.productName)
  if (product && product.description) {
    return parseProductDescription(product.description)
  }
  
  return { image: null, text: '' }
})

function handleQuantityChange(quantity: number) {
  if (quantity > 0) {
    emit('update', props.item.itemId, quantity)
  }
}

function handleRemove() {
  emit('remove', props.item.itemId)
}
</script>

<template>
  <div class="cart-item">
    <div class="item-info">
      <div class="item-image">
        <img v-if="descriptionData.image" :src="getFullImageUrl(descriptionData.image)" :alt="item.productName" @error="($event.target as HTMLImageElement).style.display = 'none'">
        <el-icon v-else :size="40" class="item-icon"><Goods /></el-icon>
      </div>
      <div class="item-details">
        <h4 class="item-name">{{ item.productName }}</h4>
        <p class="item-sub">{{ item.itemName }}</p>
        <p class="item-price">{{ formatPrice(item.listPrice) }}</p>
      </div>
    </div>

    <div class="item-quantity">
      <el-input-number
        :model-value="item.quantity"
        :min="1"
        :max="99"
        @update:model-value="handleQuantityChange"
      />
    </div>

    <div class="item-total">
      <span class="total-label">小计</span>
      <span class="total-price">{{ formatPrice(total) }}</span>
    </div>

    <div class="item-actions">
      <el-button type="danger" text @click="handleRemove">
        删除
      </el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.cart-item {
  display: flex;
  align-items: center;
  padding: 20px;
  background: #fff;
  border-bottom: 1px solid #ebeef5;
  gap: 20px;
}

.item-info {
  display: flex;
  align-items: center;
  gap: 15px;
  flex: 1;
}

.item-image {
  width: 80px;
  height: 80px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f7fa;
  border-radius: 4px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.item-icon {
  color: #c0c4cc;
}

.item-details {
  flex: 1;
}

.item-name {
  font-size: 18px;
  color: #303133;
  margin-bottom: 4px;
}

.item-sub {
  font-size: 15px;
  color: #909399;
  margin-bottom: 4px;
}

.item-price {
  font-size: 16px;
  color: #f56c6c;
}

.item-quantity {
  width: 120px;
}

.item-total {
  width: 100px;
  text-align: center;
}

.total-label {
  display: block;
  font-size: 14px;
  color: #909399;
}

.total-price {
  display: block;
  font-size: 20px;
  color: #f56c6c;
  font-weight: bold;
}

.item-actions {
  width: 80px;
}
</style>