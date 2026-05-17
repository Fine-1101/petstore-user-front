<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useOrderStore } from '@/stores/order'
import { formatPrice, formatDateTime } from '@/utils/format'
import OrderStatus from '@/components/business/OrderStatus.vue'
import { Loading } from '@element-plus/icons-vue'

const route = useRoute()
const orderStore = useOrderStore()

const orderId = computed(() => Number(route.params.id))
const order = computed(() => orderStore.currentOrder)
const loading = computed(() => orderStore.loading)

onMounted(() => {
  orderStore.fetchOrderDetail(orderId.value)
})
</script>

<template>
  <div class="order-detail-page">
    <div class="container">
      <h1 class="page-title">订单详情</h1>

      <div v-if="loading" class="loading-wrapper">
        <el-icon class="is-loading" :size="40"><Loading /></el-icon>
        <p>加载中...</p>
      </div>

      <template v-else-if="order">
        <div class="order-detail">
          <el-card class="info-card">
            <template #header>
              <div class="card-header">
                <span>订单信息</span>
                <OrderStatus :status="order.status" />
              </div>
            </template>
            <el-descriptions :column="2" border>
              <el-descriptions-item label="订单号">{{ order.orderId }}</el-descriptions-item>
              <el-descriptions-item label="下单时间">{{ formatDateTime(order.orderDate) }}</el-descriptions-item>
              <el-descriptions-item label="收货人">
                {{ order.shipToFirstName }} {{ order.shipToLastName }}
              </el-descriptions-item>
              <el-descriptions-item label="订单总额">
                <span class="price">{{ formatPrice(order.totalPrice) }}</span>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card class="info-card">
            <template #header>
              <span>收货地址</span>
            </template>
            <el-descriptions :column="1" border>
              <el-descriptions-item label="地址">
                {{ order.shipAddress1 }}
                {{ order.shipAddress2 }}
                {{ order.shipCity }}, {{ order.shipState }} {{ order.shipZip }}, {{ order.shipCountry }}
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card class="info-card">
            <template #header>
              <span>支付信息</span>
            </template>
            <el-descriptions :column="2" border>
              <el-descriptions-item label="支付方式">{{ order.cardType }}</el-descriptions-item>
              <el-descriptions-item label="卡号">{{ order.creditCard }}</el-descriptions-item>
              <el-descriptions-item label="有效期">{{ order.expiryDate }}</el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card class="info-card">
            <template #header>
              <span>商品清单</span>
            </template>
            <el-table :data="order.lineItems" border>
              <el-table-column prop="lineNum" label="序号" width="60" />
              <el-table-column prop="itemName" label="商品名称" />
              <el-table-column prop="quantity" label="数量" width="80" />
              <el-table-column prop="unitPrice" label="单价" width="100">
                <template #default="{ row }">
                  {{ formatPrice(row.unitPrice) }}
                </template>
              </el-table-column>
              <el-table-column prop="total" label="小计" width="100">
                <template #default="{ row }">
                  {{ formatPrice(row.total) }}
                </template>
              </el-table-column>
            </el-table>
          </el-card>
        </div>
      </template>

      <div v-else class="empty-wrapper">
        <el-empty description="订单不存在" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.order-detail-page {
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

.order-detail {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-card {
  :deep(.el-card__header) {
    font-weight: bold;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}

.price {
  color: #f56c6c;
  font-weight: bold;
  font-size: 20px;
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