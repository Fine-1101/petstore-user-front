import request from './request'

export interface UserLog {
  logId: number
  username: string
  actionType: string
  itemId: string | null
  description: string
  createTime: string
}

export function getUserLogs() {
  return request<UserLog[]>({
    url: '/logs',
    method: 'get'
  })
}