const STORAGE_PREFIX = 'petstore_'

export function setLocalStorage(key: string, value: any): void {
  try {
    const serialized = JSON.stringify(value)
    localStorage.setItem(STORAGE_PREFIX + key, serialized)
  } catch (error) {
    console.error('Error saving to localStorage:', error)
  }
}

export function getLocalStorage<T>(key: string, defaultValue?: T): T | null {
  try {
    const item = localStorage.getItem(STORAGE_PREFIX + key)
    return item ? JSON.parse(item) : defaultValue ?? null
  } catch (error) {
    console.error('Error reading from localStorage:', error)
    return defaultValue ?? null
  }
}

export function removeLocalStorage(key: string): void {
  localStorage.removeItem(STORAGE_PREFIX + key)
}

export function clearLocalStorage(): void {
  Object.keys(localStorage)
    .filter(key => key.startsWith(STORAGE_PREFIX))
    .forEach(key => localStorage.removeItem(key))
}