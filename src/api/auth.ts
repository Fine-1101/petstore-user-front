import request from './request'

export function register(data: {
  username: string
  password: string
  email: string
  firstName: string
  lastName: string
  phone?: string
}) {
  return request({
    url: '/auth/register',
    method: 'post',
    data
  })
}

export function login(data: { username: string; password: string }) {
  return request({
    url: '/auth/login',
    method: 'post',
    data
  })
}

export function checkUsername(username: string) {
  return request({
    url: '/auth/check-username',
    method: 'get',
    params: { username }
  })
}

export interface LoginResponse {
  token: string
  username: string
  expiresIn: number
  tokenType: string
}

export interface CheckUsernameResponse {
  exists: boolean
}