<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <h4>关于我们</h4>
          <p>MyPetStore 是专业的宠物用品商城，为您的宠物提供最优质的产品和服务。</p>
        </div>

        <div class="footer-section">
          <h4>快速链接</h4>
          <ul>
            <li><RouterLink to="/products">商品列表</RouterLink></li>
            <li><RouterLink to="/cart">购物车</RouterLink></li>
            <li><RouterLink to="/orders">我的订单</RouterLink></li>
          </ul>
        </div>

        <div class="footer-section">
          <h4>联系方式</h4>
          <p>电话: 400-123-4567</p>
          <p>邮箱: support@mypetstore.com</p>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2026 MyPetStore. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  background: #f5f7fa;
  border-top: 1px solid #ebeef5;
  padding: 40px 0 20px;
  margin-top: 60px;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
  margin-bottom: 30px;
}

.footer-section {
  h4 {
    font-size: 18px;
    color: #303133;
    margin-bottom: 15px;
  }

  p {
    color: #606266;
    font-size: 16px;
    line-height: 1.6;
  }

  ul {
    li {
      margin-bottom: 8px;
    }

    a {
      color: #606266;
      font-size: 16px;

      &:hover {
        color: #409eff;
      }
    }
  }
}

.footer-bottom {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #ebeef5;

  p {
    color: #909399;
    font-size: 15px;
  }
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .footer-content {
    grid-template-columns: 1fr;
  }
}
</style>