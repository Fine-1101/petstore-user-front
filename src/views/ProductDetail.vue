<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '@/stores/product'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import { formatPrice, parseProductDescription, getFullImageUrl } from '@/utils/format'
import { Goods, Loading } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()
const userStore = useUserStore()

const productId = computed(() => route.params.id as string)
const product = computed(() => productStore.currentProduct)
const items = computed(() => productStore.productItems)
const loading = computed(() => productStore.loading)

const descriptionData = computed(() => {
  if (!product.value?.description) return { image: null, text: '' }
  return parseProductDescription(product.value.description)
})

const selectedItemId = ref<string | null>(null)
const quantity = ref(1)
const addToCartLoading = ref(false)

const selectedItem = computed(() => {
  return items.value.find((item: any) => item.itemId === selectedItemId.value)
})

const totalPrice = computed(() => {
  if (!selectedItem.value) return 0
  return selectedItem.value.listPrice * quantity.value
})

onMounted(async () => {
  await productStore.fetchProductById(productId.value)
  await productStore.fetchProductItems(productId.value)
  if (items.value.length > 0 && items.value[0]) {
    selectedItemId.value = items.value[0].itemId
  }
})

async function handleAddToCart() {
  if (!selectedItemId.value) {
    ElMessage.warning('请选择商品规格')
    return
  }

  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }

  addToCartLoading.value = true
  try {
    await cartStore.addToCart(selectedItemId.value, quantity.value)
    ElMessage.success('添加购物车成功')
  } catch (error) {
    console.error('Add to cart failed:', error)
  } finally {
    addToCartLoading.value = false
  }
}

async function handleBuyNow() {
  if (!selectedItemId.value) {
    ElMessage.warning('请选择商品规格')
    return
  }

  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }

  if (!selectedItem.value?.inStock) {
    ElMessage.warning('该商品缺货')
    return
  }

  addToCartLoading.value = true
  try {
    await cartStore.addToCart(selectedItemId.value, quantity.value)
    router.push('/checkout')
  } catch (error) {
    console.error('Buy now failed:', error)
  } finally {
    addToCartLoading.value = false
  }
}
</script>

<template>
  <div class="product-detail-page">
    <div class="container">
      <div v-if="loading" class="loading-wrapper">
        <el-icon class="is-loading" :size="40"><Loading /></el-icon>
        <p>加载中...</p>
      </div>

      <div v-else-if="product" class="product-detail-container">
        <div class="product-detail">
          <div class="product-image">
            <img v-if="descriptionData.image" :src="getFullImageUrl(descriptionData.image)" :alt="product.name" @error="($event.target as HTMLImageElement).style.display = 'none'">
            <el-icon v-else :size="200"><Goods /></el-icon>
          </div>

          <div class="product-info">
            <h1 class="product-name">{{ product.name }}</h1>
            <p class="product-desc">{{ descriptionData.text }}</p>

            <div class="product-items" v-if="items.length > 0">
              <h3>选择规格</h3>
              <el-radio-group v-model="selectedItemId" class="item-radio-group">
                <el-radio v-for="item in items" :key="item.itemId" :value="item.itemId">
                  {{ item.attr1 || '默认' }}
                  <span class="item-price">{{ formatPrice(item.listPrice) }}</span>
                </el-radio>
              </el-radio-group>
            </div>

            <div class="product-price" v-if="selectedItem">
              <span class="price-label">单价</span>
              <span class="price-value">{{ formatPrice(selectedItem.listPrice) }}</span>
            </div>

            <div class="product-quantity">
              <span class="quantity-label">数量</span>
              <el-input-number v-model="quantity" :min="1" :max="99" />
            </div>

            <div class="product-total" v-if="selectedItem">
              <span class="total-label">总计</span>
              <span class="total-value">{{ formatPrice(totalPrice) }}</span>
            </div>

            <div class="product-stock" v-if="selectedItem">
              <el-tag :type="selectedItem.inStock ? 'success' : 'danger'">
                {{ selectedItem.inStock ? '有货' : '缺货' }}
              </el-tag>
              <span class="stock-count">库存: {{ selectedItem.quantity }}</span>
            </div>

            <div class="product-actions">
              <el-button
                type="primary"
                size="large"
                :loading="addToCartLoading"
                :disabled="!selectedItem || !selectedItem.inStock"
                @click="handleAddToCart"
              >
                加入购物车
              </el-button>
              <el-button
                type="warning"
                size="large"
                :loading="addToCartLoading"
                :disabled="!selectedItem || !selectedItem.inStock"
                @click="handleBuyNow"
              >
                立即购买
              </el-button>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="empty-wrapper">
        <el-empty description="商品不存在" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.product-detail-page {
  padding: 30px 0;
}

.loading-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 0;

  .el-icon {
    animation: rotate 1s linear infinite;
    color: #409eff;
  }

  p {
    margin-top: 15px;
    color: #909399;
  }
}

.empty-wrapper {
  padding: 100px 0;
}

.product-detail {
  display: flex;
  gap: 60px;
  background: #fff;
  padding: 40px;
  border-radius: 8px;
  border: 1px solid #ebeef5;
}

.product-image {
  width: 400px;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f7fa;
  border-radius: 8px;
  color: #c0c4cc;
  flex-shrink: 0;
  overflow: hidden;

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
}

.product-info {
  flex: 1;
}

.product-name {
  font-size: 30px;
  color: #303133;
  margin-bottom: 15px;
}

.product-desc {
  font-size: 16px;
  color: #606266;
  line-height: 1.6;
  margin-bottom: 30px;
}

.product-items {
  margin-bottom: 25px;

  h3 {
    font-size: 18px;
    color: #303133;
    margin-bottom: 15px;
  }
}

.item-radio-group {
  display: flex;
  flex-direction: column;
  gap: 10px;

  :deep(.el-radio) {
    margin-right: 0;
    padding: 10px 15px;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
  }

  :deep(.el-radio.is-checked) {
    border-color: #409eff;
    background: #ecf5ff;
  }

  .item-price {
    margin-left: 10px;
    color: #f56c6c;
  }
}

.product-price,
.product-quantity,
.product-total {
  margin-bottom: 20px;
}

.price-label,
.quantity-label,
.total-label {
  display: inline-block;
  width: 80px;
  font-size: 16px;
  color: #909399;
}

.price-value {
  font-size: 26px;
  color: #f56c6c;
  font-weight: bold;
}

.total-value {
  font-size: 30px;
  color: #f56c6c;
  font-weight: bold;
}

.product-stock {
  margin-bottom: 30px;

  .stock-count {
    margin-left: 15px;
    color: #909399;
    font-size: 16px;
  }
}

.product-actions {
  display: flex;
  gap: 15px;
}

@media (max-width: 768px) {
  .product-detail {
    flex-direction: column;
    gap: 30px;
  }

  .product-image {
    width: 100%;
    height: 300px;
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