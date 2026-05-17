<script setup lang="ts">
import { Loading } from '@element-plus/icons-vue'

defineProps<{
  loading?: boolean
  size?: 'small' | 'default' | 'large'
}>()
</script>

<template>
  <div v-if="loading" class="loading-container" :class="size">
    <div class="loading-spinner">
      <el-icon class="is-loading"><Loading /></el-icon>
    </div>
    <p v-if="$slots.default" class="loading-text">
      <slot />
    </p>
  </div>
  <slot v-else />
</template>

<style lang="scss" scoped>
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 0;

  &.small {
    padding: 20px 0;

    .loading-spinner .el-icon {
      font-size: 26px;
    }
  }

  &.large {
    padding: 60px 0;

    .loading-spinner .el-icon {
      font-size: 50px;
    }

    .loading-text {
      font-size: 18px;
    }
  }
}

.loading-spinner {
  .el-icon {
    font-size: 34px;
    color: #409eff;
    animation: rotate 1s linear infinite;
  }
}

.loading-text {
  margin-top: 12px;
  font-size: 16px;
  color: #909399;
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