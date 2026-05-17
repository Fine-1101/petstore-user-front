import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login as apiLogin, register as apiRegister } from '@/api/auth'
import { getUserProfile } from '@/api/user'
import { setToken, removeToken, getToken } from '@/utils/auth'

export const useUserStore = defineStore('user', () => {
  const token = ref<string>(getToken() || '')
  const userInfo = ref<any>(null)

  const isLoggedIn = computed(() => !!token.value)

  async function login(loginForm: { username: string; password: string }) {
    const data: any = await apiLogin(loginForm)
    token.value = data.token
    setToken(data.token)
    fetchUserInfo()
  }

  async function register(registerData: any) {
    await apiRegister(registerData)
  }

  async function fetchUserInfo() {
    try {
      const result: any = await getUserProfile()
      userInfo.value = result
    } catch (error) {
      console.error('Failed to fetch user info:', error)
      userInfo.value = null
    }
  }

  function logout() {
    token.value = ''
    userInfo.value = null
    removeToken()
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    login,
    register,
    fetchUserInfo,
    logout
  }
})