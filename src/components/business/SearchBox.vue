<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from '@element-plus/icons-vue'

const router = useRouter()

const keyword = ref('')

function handleSearch() {
  router.push({ name: 'products', query: { keyword: keyword.value } })
}

function clearSearch() {
  keyword.value = ''
  router.push({ name: 'products' })
}
</script>

<template>
  <div class="search-box">
    <el-input
      v-model="keyword"
      placeholder="搜索商品..."
      size="large"
      clearable
      @keyup.enter="handleSearch"
      @clear="clearSearch"
    >
      <template #append>
        <el-button :icon="Search" @click="handleSearch" />
      </template>
    </el-input>
  </div>
</template>

<style lang="scss" scoped>
.search-box {
  width: 100%;
  max-width: 500px;

  :deep(.el-input__wrapper) {
    border-radius: 4px 0 0 4px;
  }

  :deep(.el-input-group__append) {
    border-radius: 0 4px 4px 0;
    background: #409eff;
    color: #fff;
    border-color: #409eff;

    .el-icon {
      color: #fff;
    }
  }
}
</style>