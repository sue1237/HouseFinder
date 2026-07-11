import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { loadJSON, saveJSON, STORAGE_KEYS } from '@/utils/storage'
import type { SortField, SortOrder } from '@/types/house'

/**
 * 设置 Store
 * 管理分页数量、默认排序、主题等用户偏好
 * 所有数据持久化到 localStorage
 */
export const useSettingStore = defineStore('setting', () => {
  // 分页数量：20 / 30 / 50
  const pageSize = ref<number>(loadJSON(STORAGE_KEYS.PAGE_SIZE, 20))

  // 默认排序
  const defaultSortField = ref<SortField>(loadJSON(STORAGE_KEYS.SORT_FIELD, 'price_wan'))
  const defaultSortOrder = ref<SortOrder>(loadJSON(STORAGE_KEYS.SORT_ORDER, 'asc'))

  // 主题
  const theme = ref<'light' | 'dark'>(loadJSON(STORAGE_KEYS.THEME, 'light'))

  // 最后浏览区域
  const lastDistrict = ref<string>(loadJSON(STORAGE_KEYS.LAST_DISTRICT, '全部'))

  // 持久化监听
  watch(pageSize, (v) => saveJSON(STORAGE_KEYS.PAGE_SIZE, v))
  watch(defaultSortField, (v) => saveJSON(STORAGE_KEYS.SORT_FIELD, v))
  watch(defaultSortOrder, (v) => saveJSON(STORAGE_KEYS.SORT_ORDER, v))
  watch(theme, (v) => saveJSON(STORAGE_KEYS.THEME, v))
  watch(lastDistrict, (v) => saveJSON(STORAGE_KEYS.LAST_DISTRICT, v))

  /** 设置分页数量 */
  function setPageSize(size: number) {
    pageSize.value = size
  }

  /** 设置默认排序 */
  function setDefaultSort(field: SortField, order: SortOrder) {
    defaultSortField.value = field
    defaultSortOrder.value = order
  }

  /** 切换主题 */
  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  return {
    pageSize,
    defaultSortField,
    defaultSortOrder,
    theme,
    lastDistrict,
    setPageSize,
    setDefaultSort,
    toggleTheme,
  }
})
