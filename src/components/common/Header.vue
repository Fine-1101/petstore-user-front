<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import { Search, ShoppingBag, ShoppingCart, User } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()

const searchKeyword = ref('')

const isLoggedIn = computed(() => userStore.isLoggedIn)
const username = computed(() => userStore.userInfo?.username || '')
const cartItemCount = computed(() => cartStore.itemCount)

function handleSearch() {
  if (searchKeyword.value.trim()) {
    router.push({ name: 'products', query: { keyword: searchKeyword.value } })
  }
}

function handleLogout() {
  userStore.logout()
  router.push('/')
}

onMounted(() => {
  if (isLoggedIn.value) {
    cartStore.fetchCart()
  }
})
</script>

<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <RouterLink to="/" class="logo">
          <el-icon :size="32"><ShoppingBag /></el-icon>
          <span class="logo-text">MyPetStore</span>
        </RouterLink>

        <div class="search-box">
          <el-input
            v-model="searchKeyword"
            placeholder="搜索商品..."
            class="search-input"
            @keyup.enter="handleSearch"
          >
            <template #append>
              <el-button :icon="Search" @click="handleSearch" />
            </template>
          </el-input>
        </div>

        <nav class="nav-menu">
          <RouterLink to="/products" class="nav-item">商品列表</RouterLink>

          <RouterLink to="/cart" class="nav-item cart-item">
            <el-badge :value="cartItemCount" :hidden="cartItemCount === 0">
              <el-icon :size="20"><ShoppingCart /></el-icon>
            </el-badge>
            <span>购物车</span>
          </RouterLink>

          <template v-if="isLoggedIn">
            <el-dropdown>
              <span class="user-dropdown">
                <el-icon :size="20"><User /></el-icon>
                <span>{{ username }}</span>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item>
                    <RouterLink to="/profile">个人中心</RouterLink>
                  </el-dropdown-item>
                  <el-dropdown-item>
                    <RouterLink to="/orders">我的订单</RouterLink>
                  </el-dropdown-item>
                  <el-dropdown-item divided @click="handleLogout">
                    退出登录
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
          <template v-else>
            <RouterLink to="/login" class="nav-item">登录</RouterLink>
            <RouterLink to="/register" class="nav-item">注册</RouterLink>
          </template>
        </nav>
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.header {
  background: #fff;
  border-bottom: 1px solid #ebeef5;
  padding: 15px 0;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 30px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #409eff;
  font-size: 22px;
  font-weight: bold;

  .logo-text {
    color: #303133;
  }
}

.search-box {
  flex: 1;
  max-width: 400px;

  .search-input {
    width: 100%;
  }
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #606266;
  font-size: 16px;
  transition: color 0.2s;

  &:hover {
    color: #409eff;
  }
}

.cart-item {
  position: relative;
}

.user-dropdown {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  color: #606266;

  &:hover {
    color: #409eff;
  }
}
</style>