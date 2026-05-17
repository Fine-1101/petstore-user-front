<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useProductStore } from '@/stores/product'
import { Menu } from '@element-plus/icons-vue'

const productStore = useProductStore()

const categories = computed(() => productStore.categories)

onMounted(() => {
  productStore.fetchCategories()
})
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-section">
      <h3 class="sidebar-title">
        <el-icon><Menu /></el-icon>
        商品分类
      </h3>
      <ul class="category-list">
        <li>
          <RouterLink to="/products" class="category-item">
            全部商品
          </RouterLink>
        </li>
        <li v-for="category in categories" :key="category.categoryId">
          <RouterLink
            :to="{ name: 'products', query: { categoryId: category.categoryId } }"
            class="category-item"
          >
            {{ category.name }}
          </RouterLink>
        </li>
      </ul>
    </div>
  </aside>
</template>

<style lang="scss" scoped>
.sidebar {
  width: 220px;
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 4px;
}

.sidebar-section {
  padding: 20px;
}

.sidebar-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  color: #303133;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #ebeef5;
}

.category-list {
  li {
    margin-bottom: 0;
  }
}

.category-item {
  display: block;
  padding: 10px 15px;
  color: #606266;
  font-size: 16px;
  border-radius: 4px;
  transition: all 0.2s;

  &:hover {
    background: #f5f7fa;
    color: #409eff;
  }

  &.active {
    background: #ecf5ff;
    color: #409eff;
  }
}
</style>