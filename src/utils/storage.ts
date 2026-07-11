/**
 * localStorage 读写工具
 * 所有持久化数据通过此模块统一管理
 */

const STORAGE_KEYS = {
  FAVORITES: 'housefinder_favorites',
  NOTES: 'housefinder_notes',
  PAGE_SIZE: 'housefinder_page_size',
  SORT_FIELD: 'housefinder_sort_field',
  SORT_ORDER: 'housefinder_sort_order',
  LAST_DISTRICT: 'housefinder_last_district',
  THEME: 'housefinder_theme',
} as const

/** 安全读取 localStorage（解析 JSON，失败返回默认值） */
export function loadJSON<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return defaultValue
    return JSON.parse(raw) as T
  } catch {
    return defaultValue
  }
}

/** 安全写入 localStorage（JSON 序列化） */
export function saveJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // localStorage 满或不可用时静默失败
    console.warn(`[HouseFinder] 无法写入 localStorage: ${key}`)
  }
}

export { STORAGE_KEYS }
