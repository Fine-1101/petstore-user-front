<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '@/stores/product'
import { Menu } from '@element-plus/icons-vue'

const router = useRouter()
const productStore = useProductStore()

const categories = computed(() => productStore.categories)

onMounted(() => {
  productStore.fetchCategories()
})

function selectCategory(categoryId?: string) {
  if (categoryId) {
    router.push({ name: 'products', query: { categoryId } })
  } else {
    router.push({ name: 'products' })
  }
}
</script>

<template>
  <div class="category-menu">
    <div class="menu-title">
      <el-icon><Menu /></el-icon>
      <span>商品分类</span>
    </div>
    <ul class="menu-list">
      <li
        class="menu-item"
        :class="{ active: !$route.query.categoryId }"
        @click="selectCategory()"
      >
        全部商品
      </li>
      <li
        v-for="category in categories"
        :key="category.categoryId"
        class="menu-item"
        :class="{ active: $route.query.categoryId === category.categoryId }"
        @click="selectCategory(category.categoryId)"
      >
        {{ category.name }}
      </li>
    </ul>
  </div>
</template>

<style lang="scss" scoped>
.category-menu {
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  overflow: hidden;
}

.menu-title {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 15px 20px;
  background: #f5f7fa;
  font-size: 18px;
  font-weight: bold;
  color: #303133;
  border-bottom: 1px solid #ebeef5;
}

.menu-list {
  padding: 10px 0;
}

.menu-item {
  padding: 12px 20px;
  font-size: 16px;
  color: #606266;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #ecf5ff;
    color: #409eff;
  }

  &.active {
    background: #409eff;
    color: #fff;
  }
}
</style>