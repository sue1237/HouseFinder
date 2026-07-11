import Papa from 'papaparse'
import type { House } from '@/types/house'

/**
 * 从 CSV 文本解析房源数据
 * 自动处理字段转换：tags 字符串→数组、unit_price_num 计算等
 */
export function parseCSV(csvText: string): House[] {
  const result = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h: string) => h.trim(),
    transform: (value: string) => value.trim(),
  })

  if (result.errors.length > 0) {
    console.warn('[HouseFinder] CSV 解析警告:', result.errors)
  }

  return result.data
    .map((row) => {
      const priceWan = parseFloat(row.price_wan) || 0
      const areaM2 = parseFloat(row.area_m2) || 0
      const buildingYearNum = parseInt(row.building_year_num, 10) || 0
      const unitPriceStr = row.unit_price ? row.unit_price.replace(/[^\d.]/g, '') : ''
      const unitPriceNum = parseFloat(unitPriceStr) || 0
      const tagsStr = row.tags || ''
      const tags = tagsStr ? tagsStr.split('|').filter((t) => t.length > 0) : []

      return {
        title: row.title || '',
        total_price: row.total_price || '',
        price_wan: priceWan,
        price_yuan: priceWan * 10000,
        unit_price: row.unit_price || '',
        unit_price_num: unitPriceNum,
        district: row.district || '',
        area: row.area || '',
        area_m2: areaM2,
        building_year: row.building_year || '',
        building_year_num: buildingYearNum,
        layout: row.layout || '',
        floor: row.floor || '',
        orientation: row.orientation || '',
        community: row.community || '',
        tags,
        url: row.url || '',
        crawl_date: row.crawl_date || '',
      } as House
    })
    .filter((h) => h.title.length > 0)
}
