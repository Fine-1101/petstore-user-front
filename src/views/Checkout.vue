<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/order'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import { CARD_TYPES } from '@/utils/constants'
import { formatPrice } from '@/utils/format'

const router = useRouter()
const cartStore = useCartStore()
const orderStore = useOrderStore()
const userStore = useUserStore()

const cartItems = computed(() => cartStore.cartItems)
const subTotal = computed(() => cartStore.subTotal)
const userInfo = computed(() => userStore.userInfo)

const loading = ref(false)
const sameAsBilling = ref(true)

const shippingForm = reactive({
  shipAddress1: '',
  shipAddress2: '',
  shipCity: '',
  shipState: '',
  shipZip: '',
  shipCountry: ''
})

const billingForm = reactive({
  billAddress1: '',
  billAddress2: '',
  billCity: '',
  billState: '',
  billZip: '',
  billCountry: ''
})

const paymentForm = reactive({
  cardType: '',
  creditCard: '',
  expiryDate: ''
})

const rules = {
  shipAddress1: [{ required: true, message: '请输入收货地址', trigger: 'blur' }],
  shipCity: [{ required: true, message: '请输入城市', trigger: 'blur' }],
  shipState: [{ required: true, message: '请输入州/省', trigger: 'blur' }],
  shipZip: [{ required: true, message: '请输入邮编', trigger: 'blur' }],
  shipCountry: [{ required: true, message: '请输入国家', trigger: 'blur' }],
  billAddress1: [{ required: true, message: '请输入账单地址', trigger: 'blur' }],
  billCity: [{ required: true, message: '请输入城市', trigger: 'blur' }],
  billState: [{ required: true, message: '请输入州/省', trigger: 'blur' }],
  billZip: [{ required: true, message: '请输入邮编', trigger: 'blur' }],
  billCountry: [{ required: true, message: '请输入国家', trigger: 'blur' }],
  cardType: [{ required: true, message: '请选择卡片类型', trigger: 'change' }],
  creditCard: [{ required: true, message: '请输入信用卡号', trigger: 'blur' }],
  expiryDate: [{ required: true, message: '请输入有效期', trigger: 'blur' }]
}

onMounted(() => {
  if (userInfo.value) {
    shippingForm.shipAddress1 = userInfo.value.address1 || ''
    shippingForm.shipAddress2 = userInfo.value.address2 || ''
    shippingForm.shipCity = userInfo.value.city || ''
    shippingForm.shipState = userInfo.value.state || ''
    shippingForm.shipZip = userInfo.value.zip || ''
    shippingForm.shipCountry = userInfo.value.country || ''

    billingForm.billAddress1 = userInfo.value.address1 || ''
    billingForm.billAddress2 = userInfo.value.address2 || ''
    billingForm.billCity = userInfo.value.city || ''
    billingForm.billState = userInfo.value.state || ''
    billingForm.billZip = userInfo.value.zip || ''
    billingForm.billCountry = userInfo.value.country || ''
  }
})

function copyShippingToBilling() {
  Object.assign(billingForm, shippingForm)
}

async function handleSubmitOrder() {
  if (cartItems.value.length === 0) {
    ElMessage.warning('购物车是空的')
    return
  }

  if (!sameAsBilling.value) {
    if (!billingForm.billAddress1 || !billingForm.billCity) {
      ElMessage.warning('请填写账单地址')
      return
    }
  }

  if (!shippingForm.shipAddress1 || !shippingForm.shipCity) {
    ElMessage.warning('请填写收货地址')
    return
  }

  if (!paymentForm.cardType || !paymentForm.creditCard || !paymentForm.expiryDate) {
    ElMessage.warning('请填写支付信息')
    return
  }

  const orderData = {
    ...shippingForm,
    ...(sameAsBilling.value ? billingForm : billingForm),
    ...paymentForm
  }

  loading.value = true
  try {
    const result: any = await orderStore.submitOrder(orderData)
    await cartStore.clearCart()
    ElMessage.success('订单提交成功')
    router.push({ name: 'order-detail', params: { id: result.orderId } })
  } catch (error) {
    console.error('Submit order failed:', error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="checkout-page">
    <div class="container">
      <h1 class="page-title">确认订单</h1>

      <div class="checkout-content">
        <div class="checkout-main">
          <el-card class="checkout-section">
            <template #header>
              <div class="section-header">
                <span class="section-title">收货地址</span>
              </div>
            </template>
            <el-form :model="shippingForm" label-width="100px">
              <el-form-item label="地址1" prop="shipAddress1">
                <el-input v-model="shippingForm.shipAddress1" placeholder="请输入地址" />
              </el-form-item>
              <el-form-item label="地址2" prop="shipAddress2">
                <el-input v-model="shippingForm.shipAddress2" placeholder="（可选）" />
              </el-form-item>
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="城市" prop="shipCity">
                    <el-input v-model="shippingForm.shipCity" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="州/省" prop="shipState">
                    <el-input v-model="shippingForm.shipState" />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="邮编" prop="shipZip">
                    <el-input v-model="shippingForm.shipZip" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="国家" prop="shipCountry">
                    <el-input v-model="shippingForm.shipCountry" />
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </el-card>

          <el-card class="checkout-section">
            <template #header>
              <div class="section-header">
                <span class="section-title">账单地址</span>
                <el-checkbox v-model="sameAsBilling" @change="sameAsBilling && copyShippingToBilling()">
                  同收货地址
                </el-checkbox>
              </div>
            </template>
            <el-form v-if="!sameAsBilling" :model="billingForm" label-width="100px">
              <el-form-item label="地址1" prop="billAddress1">
                <el-input v-model="billingForm.billAddress1" />
              </el-form-item>
              <el-form-item label="地址2" prop="billAddress2">
                <el-input v-model="billingForm.billAddress2" />
              </el-form-item>
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="城市" prop="billCity">
                    <el-input v-model="billingForm.billCity" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="州/省" prop="billState">
                    <el-input v-model="billingForm.billState" />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="邮编" prop="billZip">
                    <el-input v-model="billingForm.billZip" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="国家" prop="billCountry">
                    <el-input v-model="billingForm.billCountry" />
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </el-card>

          <el-card class="checkout-section">
            <template #header>
              <div class="section-header">
                <span class="section-title">支付信息</span>
              </div>
            </template>
            <el-form :model="paymentForm" label-width="100px">
              <el-form-item label="卡片类型" prop="cardType">
                <el-select v-model="paymentForm.cardType" placeholder="请选择">
                  <el-option v-for="type in CARD_TYPES" :key="type.value" :label="type.label" :value="type.value" />
                </el-select>
              </el-form-item>
              <el-form-item label="卡号" prop="creditCard">
                <el-input v-model="paymentForm.creditCard" placeholder="请输入卡号" />
              </el-form-item>
              <el-form-item label="有效期" prop="expiryDate">
                <el-input v-model="paymentForm.expiryDate" placeholder="MM/YY" />
              </el-form-item>
            </el-form>
          </el-card>
        </div>

        <aside class="checkout-sidebar">
          <el-card>
            <template #header>
              <span>订单摘要</span>
            </template>
            <div class="order-items">
              <div v-for="item in cartItems" :key="item.itemId" class="order-item">
                <div class="item-info">
                  <span class="item-name">{{ item.productName }}</span>
                  <span class="item-spec">{{ item.itemName }} x {{ item.quantity }}</span>
                </div>
                <span class="item-price">{{ formatPrice(item.total) }}</span>
              </div>
            </div>
            <el-divider />
            <div class="order-total">
              <span>合计</span>
              <span class="total-price">{{ formatPrice(subTotal) }}</span>
            </div>
            <el-button
              type="primary"
              size="large"
              :loading="loading"
              class="submit-button"
              @click="handleSubmitOrder"
            >
              提交订单
            </el-button>
          </el-card>
        </aside>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.checkout-page {
  padding: 30px 0;
}

.page-title {
  font-size: 26px;
  color: #303133;
  margin-bottom: 30px;
}

.checkout-content {
  display: flex;
  gap: 30px;
}

.checkout-main {
  flex: 1;
}

.checkout-section {
  margin-bottom: 20px;

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .section-title {
    font-weight: bold;
    font-size: 18px;
  }
}

.checkout-sidebar {
  width: 350px;
  flex-shrink: 0;
}

.order-items {
  max-height: 300px;
  overflow-y: auto;
}

.order-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #ebeef5;

  &:last-child {
    border-bottom: none;
  }
}

.item-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.item-name {
  font-size: 16px;
  color: #303133;
}

.item-spec {
  font-size: 16px;
  color: #909399;
}

.item-price {
  font-size: 16px;
  color: #606266;
}

.order-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
  color: #303133;
  margin-bottom: 20px;

  .total-price {
    font-size: 26px;
    color: #f56c6c;
    font-weight: bold;
  }
}

.submit-button {
  width: 100%;
}

@media (max-width: 1024px) {
  .checkout-content {
    flex-direction: column-reverse;
  }

  .checkout-sidebar {
    width: 100%;
  }
}
</style>