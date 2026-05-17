export function formatPrice(price: number | string): string {
  const num = typeof price === 'string' ? parseFloat(price) : price
  return `¥${num.toFixed(2)}`
}

export function formatDate(date: string | Date, format: string = 'YYYY-MM-DD'): string {
  if (!date) return '-'
  const d = typeof date === 'string' ? new Date(date) : date
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const seconds = String(d.getSeconds()).padStart(2, '0')

  return format
    .replace('YYYY', String(year))
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}

export function formatDateTime(date: string | Date): string {
  return formatDate(date, 'YYYY-MM-DD HH:mm:ss')
}

export function formatOrderDate(date: string | Date): string {
  return formatDate(date, 'YYYY-MM-DD')
}

export function parseProductDescription(description: string): { image: string | null; text: string } {
  description = description.replace(/(\.\.\/images\/|\/api\/images\/)/g, '/images/')
  const imageRegex = /<image\s+src=["']([^"']+)["']>/i
  const match = description.match(imageRegex)

  if (match) {
    const image = match[1] || null
    const text = description.replace(imageRegex, '').trim()
    return { image, text }
  }

  return { image: null, text: description }
}

const IMAGE_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

export function getFullImageUrl(imagePath: string | null): string | undefined {
  if (!imagePath) return undefined
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath
  }
  return `/api${imagePath.startsWith('/') ? '' : '/'}${imagePath}`
}