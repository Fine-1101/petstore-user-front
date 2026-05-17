<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import { useProductStore } from '@/stores/product'
import CartItem from '@/components/common/CartItem.vue'
import { formatPrice } from '@/utils/format'

const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()
const productStore = useProductStore()

const cartItems = computed(() => cartStore.cartItems)
const subTotal = computed(() => cartStore.subTotal)
const isLoggedIn = computed(() => userStore.isLoggedIn)

onMounted(() => {
  if (isLoggedIn.value) {
    cartStore.fetchCart()
    productStore.fetchProducts()
  }
})

async function handleUpdateQuantity(itemId: string, quantity: number) {
  await cartStore.updateCartItem(itemId, quantity)
}

async function handleRemoveItem(itemId: string) {
  await cartStore.removeCartItem(itemId)
}

function handleCheckout() {
  router.push('/checkout')
}
</script>

<template>
  <div class="cart-page">
    <div class="container">
      <h1 class="page-title">购物车</h1>

      <div v-if="!isLoggedIn" class="login-prompt">
        <el-empty description="请先登录查看购物车">
          <el-button type="primary" @click="router.push('/login')">去登录</el-button>
        </el-empty>
      </div>

      <div v-else-if="cartItems.length === 0" class="empty-cart">
        <el-empty description="购物车是空的">
          <el-button type="primary" @click="router.push('/products')">去购物</el-button>
        </el-empty>
      </div>

      <div v-else class="cart-content">
        <div class="cart-items">
          <div class="cart-header">
            <span class="header-info">商品信息</span>
            <span class="header-price">单价</span>
            <span class="header-quantity">数量</span>
            <span class="header-total">小计</span>
            <span class="header-action">操作</span>
          </div>

          <CartItem
            v-for="item in cartItems"
            :key="item.itemId"
            :item="item"
            @update="handleUpdateQuantity"
            @remove="handleRemoveItem"
          />
        </div>

        <div class="cart-summary">
          <div class="summary-row">
            <span class="summary-label">商品总数</span>
            <span class="summary-value">{{ cartStore.itemCount }} 件</span>
          </div>
          <div class="summary-row total">
            <span class="summary-label">合计</span>
            <span class="summary-value">{{ formatPrice(subTotal) }}</span>
          </div>
          <el-button type="primary" size="large" class="checkout-button" @click="handleCheckout">
            去结算
          </el-button>
          <el-button type="default" size="large" class="continue-shopping-button" @click="router.push('/products')">继续购物</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.cart-page {
  padding: 30px 0;
}

.page-title {
  font-size: 26px;
  color: #303133;
  margin-bottom: 30px;
}

.login-prompt,
.empty-cart {
  background: #fff;
  padding: 60px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  text-align: center;
}

.cart-content {
  display: flex;
  gap: 30px;
}

.cart-items {
  flex: 1;
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  overflow: hidden;
}

.cart-header {
  display: flex;
  align-items: center;
  padding: 15px 20px;
  background: #f5f7fa;
  font-size: 16px;
  color: #909399;
  border-bottom: 1px solid #ebeef5;
}

.header-info {
  flex: 1;
}

.header-price {
  width: 120px;
  text-align: center;
}

.header-quantity {
  width: 120px;
  text-align: center;
}

.header-total {
  width: 100px;
  text-align: center;
}

.header-action {
  width: 80px;
  text-align: center;
}

.cart-summary {
  width: 300px;
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 20px;
  height: fit-content;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  font-size: 16px;
  color: #606266;

  &.total {
    border-top: 1px solid #ebeef5;
    margin-top: 10px;
    padding-top: 20px;

    .summary-label {
      font-size: 18px;
      font-weight: bold;
      color: #303133;
    }

    .summary-value {
      font-size: 26px;
      color: #f56c6c;
      font-weight: bold;
    }
  }
}

.checkout-button {
  width: 100%;
  margin-top: 20px;
  height: 44px;
  line-height: 44px;
  padding: 0;
  box-sizing: border-box;
  border-radius: 4px;
}

.continue-shopping-button {
  width: 100%;
  margin-top: 20px;
  height: 44px;
  line-height: 44px;
  padding: 0;
  box-sizing: border-box;
  border-radius: 4px;
}

@media (max-width: 768px) {
  .cart-content {
    flex-direction: column;
  }

  .cart-summary {
    width: 100%;
  }
}
</style>