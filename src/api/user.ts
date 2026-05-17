import request from './request'

export interface UserProfile {
  username: string
  email: string
  firstName: string
  lastName: string
  phone: string
  address1: string
  address2: string
  city: string
  state: string
  zip: string
  country: string
  favouriteCategoryId: string
  languagePreference: string
}

export function getUserProfile() {
  return request<UserProfile>({
    url: '/users/profile',
    method: 'get'
  })
}

export function updateProfile(data: Partial<UserProfile>) {
  return request({
    url: '/users/profile',
    method: 'put',
    data
  })
}

export function changePassword(data: { oldPassword: string; newPassword: string }) {
  return request({
    url: '/users/password',
    method: 'put',
    data
  })
}