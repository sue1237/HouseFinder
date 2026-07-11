import type { House, SortField, SortOrder } from '@/types/house'

/**
 * 对房源列表排序
 * 将 field 为 0 的记录（无有效数据）排在最后
 */
export function sortHouses(houses: House[], field: SortField, order: SortOrder): House[] {
  const sorted = [...houses].sort((a, b) => {
    let aVal = a[field] as number
    let bVal = b[field] as number

    // 值为 0 表示数据缺失，排到最后
    if (aVal === 0 && bVal === 0) return 0
    if (aVal === 0) return 1
    if (bVal === 0) return -1

    return order === 'asc' ? aVal - bVal : bVal - aVal
  })

  return sorted
}
