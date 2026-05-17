export function validateUsername(username: string): string | null {
  if (!username) {
    return '用户名不能为空'
  }
  if (username.length < 3) {
    return '用户名长度不能少于3位'
  }
  if (username.length > 20) {
    return '用户名长度不能超过20位'
  }
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return '用户名只能包含字母、数字和下划线'
  }
  return null
}

export function validatePassword(password: string): string | null {
  if (!password) {
    return '密码不能为空'
  }
  if (password.length < 6) {
    return '密码长度不能少于6位'
  }
  if (password.length > 20) {
    return '密码长度不能超过20位'
  }
  return null
}

export function validateEmail(email: string): string | null {
  if (!email) {
    return '邮箱不能为空'
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return '请输入有效的邮箱地址'
  }
  return null
}

export function validatePhone(phone: string): string | null {
  if (!phone) {
    return null
  }
  const phoneRegex = /^1[3-9]\d{9}$/
  if (!phoneRegex.test(phone)) {
    return '请输入有效的手机号码'
  }
  return null
}

export function validateRequired(value: any, fieldName: string): string | null {
  if (!value || (typeof value === 'string' && !value.trim())) {
    return `${fieldName}不能为空`
  }
  return null
}