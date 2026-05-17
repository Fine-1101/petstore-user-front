<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { checkUsername } from '@/api/auth'
import { ElMessage } from 'element-plus'
import { validateUsername, validatePassword, validateEmail } from '@/utils/validate'

const router = useRouter()
const userStore = useUserStore()

const registerForm = reactive({
  username: '',
  password: '',
  confirmPassword: '',
  email: '',
  firstName: '',
  lastName: '',
  phone: ''
})

const loading = ref(false)
const checkingUsername = ref(false)
const usernameExists = ref(false)
const formRef = ref()

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  confirmPassword: [{ required: true, message: '请确认密码', trigger: 'blur' }],
  email: [{ required: true, message: '请输入邮箱', trigger: 'blur' }],
  firstName: [{ required: true, message: '请输入名字', trigger: 'blur' }],
  lastName: [{ required: true, message: '请输入姓氏', trigger: 'blur' }]
}

let usernameCheckTimer: ReturnType<typeof setTimeout> | null = null

async function checkUsernameExists() {
  if (!registerForm.username) return

  const error = validateUsername(registerForm.username)
  if (error) {
    ElMessage.warning(error)
    return
  }

  checkingUsername.value = true
  try {
    const result: any = await checkUsername(registerForm.username)
    usernameExists.value = result.exists
    if (result.exists) {
      ElMessage.warning('用户名已存在')
    }
  } catch (error) {
    console.error('Check username failed:', error)
  } finally {
    checkingUsername.value = false
  }
}

function handleUsernameBlur() {
  if (usernameCheckTimer) clearTimeout(usernameCheckTimer)
  usernameCheckTimer = setTimeout(checkUsernameExists, 300)
}

async function handleRegister() {
  const usernameError = validateUsername(registerForm.username)
  if (usernameError) {
    ElMessage.warning(usernameError)
    return
  }

  if (usernameExists.value) {
    ElMessage.warning('用户名已存在')
    return
  }

  const passwordError = validatePassword(registerForm.password)
  if (passwordError) {
    ElMessage.warning(passwordError)
    return
  }

  if (registerForm.password !== registerForm.confirmPassword) {
    ElMessage.warning('两次输入的密码不一致')
    return
  }

  const emailError = validateEmail(registerForm.email)
  if (emailError) {
    ElMessage.warning(emailError)
    return
  }

  if (!registerForm.firstName || !registerForm.lastName) {
    ElMessage.warning('请填写姓名')
    return
  }

  loading.value = true
  try {
    await userStore.register(registerForm)
    ElMessage.success('注册成功，请登录')
    router.push('/login')
  } catch (error) {
    console.error('Register failed:', error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="register-page">
    <div class="register-container">
      <div class="register-card">
        <h2 class="register-title">用户注册</h2>

        <el-form
          ref="formRef"
          :model="registerForm"
          :rules="rules"
          class="register-form"
          @submit.prevent="handleRegister"
        >
          <el-form-item prop="username">
            <el-input
              v-model="registerForm.username"
              placeholder="用户名"
              size="large"
              prefix-icon="User"
              :loading="checkingUsername"
              @blur="handleUsernameBlur"
            />
          </el-form-item>

          <el-form-item prop="password">
            <el-input
              v-model="registerForm.password"
              type="password"
              placeholder="密码"
              size="large"
              prefix-icon="Lock"
              show-password
            />
          </el-form-item>

          <el-form-item prop="confirmPassword">
            <el-input
              v-model="registerForm.confirmPassword"
              type="password"
              placeholder="确认密码"
              size="large"
              prefix-icon="Lock"
              show-password
            />
          </el-form-item>

          <el-form-item prop="email">
            <el-input
              v-model="registerForm.email"
              placeholder="邮箱"
              size="large"
              prefix-icon="Message"
            />
          </el-form-item>

          <div class="name-row">
            <el-form-item prop="firstName" class="name-item">
              <el-input
                v-model="registerForm.firstName"
                placeholder="名字"
                size="large"
              />
            </el-form-item>

            <el-form-item prop="lastName" class="name-item">
              <el-input
                v-model="registerForm.lastName"
                placeholder="姓氏"
                size="large"
              />
            </el-form-item>
          </div>

          <el-form-item prop="phone">
            <el-input
              v-model="registerForm.phone"
              placeholder="电话（可选）"
              size="large"
              prefix-icon="Phone"
            />
          </el-form-item>

          <el-form-item>
            <el-button
              type="primary"
              size="large"
              :loading="loading"
              class="register-button"
              native-type="submit"
            >
              注册
            </el-button>
          </el-form-item>
        </el-form>

        <div class="register-footer">
          <span>已有账号？</span>
          <RouterLink to="/login">立即登录</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.register-page {
  min-height: calc(100vh - 200px);
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 20px;
}

.register-card {
  width: 100%;
  max-width: 420px;
  background: #fff;
  border-radius: 8px;
  padding: 40px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.register-title {
  text-align: center;
  font-size: 26px;
  color: #303133;
  margin-bottom: 30px;
}

.register-form {
  :deep(.el-form-item) {
    margin-bottom: 20px;
  }
}

.name-row {
  display: flex;
  gap: 15px;

  .name-item {
    flex: 1;
  }
}

.register-button {
  width: 100%;
}

.register-footer {
  text-align: center;
  font-size: 16px;
  color: #909399;

  a {
    color: #409eff;
    margin-left: 5px;

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>