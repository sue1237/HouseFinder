/** 房源核心数据类型 */
export interface House {
  title: string
  total_price: string
  price_wan: number
  price_yuan: number
  unit_price: string
  unit_price_num: number
  district: string
  area: string
  area_m2: number
  building_year: string
  building_year_num: number
  layout: string
  floor: string
  orientation: string
  community: string
  tags: string[]
  url: string
  crawl_date: string
}

/** 筛选条件 */
export interface FilterOptions {
  priceMin: number | null
  priceMax: number | null
  areaMin: number | null
  areaMax: number | null
  yearMin: number | null
  yearMax: number | null
  selectedTags: string[]
  orientation: string // '' 表示不限
}

/** 排序字段 */
export type SortField = 'price_wan' | 'building_year_num' | 'area_m2' | 'unit_price_num'

/** 排序方向 */
export type SortOrder = 'asc' | 'desc'

/** 排序配置 */
export interface SortConfig {
  field: SortField
  order: SortOrder
}
