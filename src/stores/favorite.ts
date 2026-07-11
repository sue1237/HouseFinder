import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { loadJSON, saveJSON, STORAGE_KEYS } from '@/utils/storage'

/**
 * 收藏 Store
 * 管理收藏列表和房源备注
 * 数据持久化到 localStorage
 */
export const useFavoriteStore = defineStore('favorite', () => {
  // 收藏的房源 URL 列表
  const favorites = ref<string[]>(loadJSON(STORAGE_KEYS.FAVORITES, []))

  // 备注字典：key = house.url, value = 备注文本
  const notes = ref<Record<string, string>>(loadJSON(STORAGE_KEYS.NOTES, {}))

  // 收藏数量
  const favoriteCount = computed(() => favorites.value.length)

  /** 判断是否已收藏 */
  function isFavorite(url: string): boolean {
    return favorites.value.includes(url)
  }

  /** 切换收藏状态 */
  function toggleFavorite(url: string): void {
    const idx = favorites.value.indexOf(url)
    if (idx >= 0) {
      favorites.value.splice(idx, 1)
    } else {
      favorites.value.push(url)
    }
    persistFavorites()
  }

  /** 添加收藏 */
  function addFavorite(url: string): void {
    if (!favorites.value.includes(url)) {
      favorites.value.push(url)
      persistFavorites()
    }
  }

  /** 取消收藏 */
  function removeFavorite(url: string): void {
    const idx = favorites.value.indexOf(url)
    if (idx >= 0) {
      favorites.value.splice(idx, 1)
      persistFavorites()
    }
  }

  /** 获取备注 */
  function getNote(url: string): string {
    return notes.value[url] || ''
  }

  /** 设置备注 */
  function setNote(url: string, note: string): void {
    notes.value[url] = note
    persistNotes()
  }

  /** 持久化收藏列表 */
  function persistFavorites() {
    saveJSON(STORAGE_KEYS.FAVORITES, favorites.value)
  }

  /** 持久化备注 */
  function persistNotes() {
    saveJSON(STORAGE_KEYS.NOTES, notes.value)
  }

  return {
    favorites,
    notes,
    favoriteCount,
    isFavorite,
    toggleFavorite,
    addFavorite,
    removeFavorite,
    getNote,
    setNote,
  }
})
