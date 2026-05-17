<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useOrderStore } from '@/stores/order'
import { formatPrice, formatOrderDate } from '@/utils/format'
import OrderStatus from '@/components/business/OrderStatus.vue'
import { Loading } from '@element-plus/icons-vue'

const orderStore = useOrderStore()

const orders = computed(() => orderStore.orders)
const loading = computed(() => orderStore.loading)

onMounted(() => {
  orderStore.fetchOrders()
})
</script>

<template>
  <div class="orders-page">
    <div class="container">
      <h1 class="page-title">我的订单</h1>

      <div v-if="loading" class="loading-wrapper">
        <el-icon class="is-loading" :size="40"><Loading /></el-icon>
        <p>加载中...</p>
      </div>

      <div v-else-if="orders.length === 0" class="empty-wrapper">
        <el-empty description="暂无订单">
          <RouterLink to="/products">
            <el-button type="primary">去购物</el-button>
          </RouterLink>
        </el-empty>
      </div>

      <div v-else class="orders-list">
        <el-card v-for="order in orders" :key="order.orderId" class="order-card">
          <template #header>
            <div class="order-header">
              <div class="order-info">
                <span class="order-id">订单号: {{ order.orderId }}</span>
                <span class="order-date">{{ formatOrderDate(order.orderDate) }}</span>
              </div>
              <OrderStatus :status="order.status" />
            </div>
          </template>

          <div class="order-content">
            <div class="order-details">
              <div class="detail-item">
                <span class="label">订单金额:</span>
                <span class="value price">{{ formatPrice(order.totalPrice) }}</span>
              </div>
              <div class="detail-item">
                <span class="label">商品数量:</span>
                <span class="value">{{ order.itemCount }} 件</span>
              </div>
            </div>

            <div class="order-actions">
              <RouterLink :to="{ name: 'order-detail', params: { id: order.orderId } }">
                <el-button type="primary" text>查看详情</el-button>
              </RouterLink>
            </div>
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.orders-page {
  padding: 30px 0;
}

.page-title {
  font-size: 26px;
  color: #303133;
  margin-bottom: 30px;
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
  padding: 60px;
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 4px;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.order-card {
  :deep(.el-card__header) {
    padding: 15px 20px;
    background: #f5f7fa;
  }
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.order-info {
  display: flex;
  gap: 20px;
  align-items: center;
}

.order-id {
  font-weight: bold;
  color: #303133;
}

.order-date {
  color: #909399;
  font-size: 16px;
}

.order-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
}

.order-details {
  display: flex;
  gap: 30px;
}

.detail-item {
  .label {
    color: #909399;
    margin-right: 8px;
  }

  .value {
    color: #606266;

    &.price {
      font-size: 20px;
      color: #f56c6c;
      font-weight: bold;
    }
  }
}

.order-actions {
  a {
    text-decoration: none;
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