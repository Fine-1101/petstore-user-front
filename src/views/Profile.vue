<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { updateProfile, changePassword } from '@/api/user'
import { getUserLogs } from '@/api/log'
import { ElMessage } from 'element-plus'
import { LANGUAGES } from '@/utils/constants'
import { formatDateTime } from '@/utils/format'

const router = useRouter()
const userStore = useUserStore()

const userInfo = computed(() => userStore.userInfo)
const isLoggedIn = computed(() => userStore.isLoggedIn)

const profileForm = reactive({
  email: '',
  firstName: '',
  lastName: '',
  phone: '',
  address1: '',
  address2: '',
  city: '',
  state: '',
  zip: '',
  country: '',
  favouriteCategoryId: '',
  languagePreference: ''
})

const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const logs = ref<any[]>([])
const activeTab = ref('profile')
const loading = ref(false)
const savingProfile = ref(false)
const changingPassword = ref(false)

onMounted(async () => {
  if (!isLoggedIn.value) {
    router.push('/login')
    return
  }

  await userStore.fetchUserInfo()
  if (userInfo.value) {
    Object.assign(profileForm, userInfo.value)
  }

  try {
    const result: any = await getUserLogs()
    logs.value = result || []
  } catch (error) {
    console.error('Failed to fetch logs:', error)
  }
})

async function handleUpdateProfile() {
  savingProfile.value = true
  try {
    await updateProfile(profileForm)
    await userStore.fetchUserInfo()
    ElMessage.success('个人信息更新成功')
  } catch (error) {
    console.error('Update profile failed:', error)
  } finally {
    savingProfile.value = false
  }
}

async function handleChangePassword() {
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    ElMessage.warning('两次输入的密码不一致')
    return
  }

  if (passwordForm.newPassword.length < 6) {
    ElMessage.warning('新密码长度不能少于6位')
    return
  }

  changingPassword.value = true
  try {
    await changePassword({
      oldPassword: passwordForm.oldPassword,
      newPassword: passwordForm.newPassword
    })
    ElMessage.success('密码修改成功')
    passwordForm.oldPassword = ''
    passwordForm.newPassword = ''
    passwordForm.confirmPassword = ''
  } catch (error) {
    console.error('Change password failed:', error)
  } finally {
    changingPassword.value = false
  }
}

function handleLogout() {
  userStore.logout()
  router.push('/')
}
</script>

<template>
  <div class="profile-page">
    <div class="container">
      <h1 class="page-title">个人中心</h1>

      <div class="profile-content">
        <el-tabs v-model="activeTab" class="profile-tabs">
          <el-tab-pane label="个人信息" name="profile">
            <el-card>
              <el-form :model="profileForm" label-width="100px" class="profile-form">
                <el-form-item label="用户名">
                  <el-input :model-value="userInfo?.username" disabled />
                </el-form-item>
                <el-form-item label="邮箱">
                  <el-input v-model="profileForm.email" />
                </el-form-item>
                <el-row :gutter="20">
                  <el-col :span="12">
                    <el-form-item label="名字">
                      <el-input v-model="profileForm.firstName" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="姓氏">
                      <el-input v-model="profileForm.lastName" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-form-item label="电话">
                  <el-input v-model="profileForm.phone" />
                </el-form-item>
                <el-form-item label="地址1">
                  <el-input v-model="profileForm.address1" />
                </el-form-item>
                <el-form-item label="地址2">
                  <el-input v-model="profileForm.address2" />
                </el-form-item>
                <el-row :gutter="20">
                  <el-col :span="12">
                    <el-form-item label="城市">
                      <el-input v-model="profileForm.city" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="州/省">
                      <el-input v-model="profileForm.state" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="20">
                  <el-col :span="12">
                    <el-form-item label="邮编">
                      <el-input v-model="profileForm.zip" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="国家">
                      <el-input v-model="profileForm.country" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-form-item label="语言">
                  <el-select v-model="profileForm.languagePreference">
                    <el-option v-for="lang in LANGUAGES" :key="lang.value" :label="lang.label" :value="lang.value" />
                  </el-select>
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" :loading="savingProfile" @click="handleUpdateProfile">
                    保存修改
                  </el-button>
                </el-form-item>
              </el-form>
            </el-card>
          </el-tab-pane>

          <el-tab-pane label="修改密码" name="password">
            <el-card>
              <el-form :model="passwordForm" label-width="120px" class="password-form">
                <el-form-item label="当前密码">
                  <el-input v-model="passwordForm.oldPassword" type="password" show-password />
                </el-form-item>
                <el-form-item label="新密码">
                  <el-input v-model="passwordForm.newPassword" type="password" show-password />
                </el-form-item>
                <el-form-item label="确认新密码">
                  <el-input v-model="passwordForm.confirmPassword" type="password" show-password />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" :loading="changingPassword" @click="handleChangePassword">
                    修改密码
                  </el-button>
                </el-form-item>
              </el-form>
            </el-card>
          </el-tab-pane>

          <el-tab-pane label="操作日志" name="logs">
            <el-card>
              <el-table :data="logs" border stripe>
                <el-table-column prop="logId" label="ID" width="80" />
                <el-table-column prop="actionType" label="操作类型" width="120" />
                <el-table-column prop="description" label="描述" />
                <el-table-column prop="createTime" label="时间" width="180">
                  <template #default="{ row }">
                    {{ formatDateTime(row.createTime) }}
                  </template>
                </el-table-column>
              </el-table>
            </el-card>
          </el-tab-pane>
        </el-tabs>

        <div class="profile-sidebar">
          <el-card>
            <template #header>
              <span>账户信息</span>
            </template>
            <div class="user-info">
              <div class="info-item">
                <span class="label">用户名</span>
                <span class="value">{{ userInfo?.username }}</span>
              </div>
              <div class="info-item">
                <span class="label">邮箱</span>
                <span class="value">{{ userInfo?.email }}</span>
              </div>
            </div>
            <el-divider />
            <el-button type="danger" plain class="logout-button" @click="handleLogout">
              退出登录
            </el-button>
          </el-card>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.profile-page {
  padding: 30px 0;
}

.page-title {
  font-size: 26px;
  color: #303133;
  margin-bottom: 30px;
}

.profile-content {
  display: flex;
  gap: 30px;
}

.profile-tabs {
  flex: 1;
}

.profile-sidebar {
  width: 300px;
  flex-shrink: 0;
}

.profile-form,
.password-form {
  max-width: 600px;
}

.user-info {
  .info-item {
    display: flex;
    justify-content: space-between;
    padding: 10px 0;

    .label {
      color: #909399;
    }

    .value {
      color: #303133;
      font-weight: 500;
    }
  }
}

.logout-button {
  width: 100%;
}

@media (max-width: 1024px) {
  .profile-content {
    flex-direction: column-reverse;
  }

  .profile-sidebar {
    width: 100%;
  }
}
</style>