import type { House, FilterOptions } from '@/types/house'

/**
 * 应用所有筛选条件过滤房源列表
 * 各条件之间为 AND 关系
 */
export function filterHouses(houses: House[], filters: FilterOptions, district: string, searchQuery: string): House[] {
  return houses.filter((h) => {
    // 区域筛选（"全部" 不过滤）
    if (district && district !== '全部' && h.district !== district) {
      return false
    }

    // 总价范围（万元）
    if (filters.priceMin !== null && h.price_wan < filters.priceMin) return false
    if (filters.priceMax !== null && h.price_wan > filters.priceMax) return false

    // 面积范围
    if (filters.areaMin !== null && h.area_m2 < filters.areaMin) return false
    if (filters.areaMax !== null && h.area_m2 > filters.areaMax) return false

    // 建造年份范围
    if (filters.yearMin !== null && h.building_year_num < filters.yearMin) return false
    if (filters.yearMax !== null && h.building_year_num > filters.yearMax) return false

    // 标签多选（至少包含一个选中标签）
    if (filters.selectedTags.length > 0) {
      const hasTag = filters.selectedTags.some((tag) => h.tags.includes(tag))
      if (!hasTag) return false
    }

    // 朝向筛选
    if (filters.orientation && filters.orientation !== '不限') {
      if (!h.orientation.includes(filters.orientation)) return false
    }

    // 模糊搜索（标题 + 小区名）
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      const titleMatch = h.title.toLowerCase().includes(q)
      const communityMatch = h.community.toLowerCase().includes(q)
      if (!titleMatch && !communityMatch) return false
    }

    return true
  })
}

/** 从房源列表中提取所有可用标签 */
export function extractAllTags(houses: House[]): string[] {
  const tagSet = new Set<string>()
  houses.forEach((h) => h.tags.forEach((t) => tagSet.add(t)))
  return Array.from(tagSet).sort()
}

/** 从房源列表中提取所有区域 */
export function extractDistricts(houses: House[]): string[] {
  const districts = new Set<string>()
  houses.forEach((h) => {
    if (h.district) districts.add(h.district)
  })
  return Array.from(districts).sort()
}
