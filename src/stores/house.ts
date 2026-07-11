import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { House, FilterOptions, SortField, SortOrder } from '@/types/house'
import { parseCSV } from '@/utils/csv'
import { filterHouses, extractAllTags, extractDistricts } from '@/utils/filter'
import { sortHouses } from '@/utils/sort'

/**
 * 房源 Store
 * 整个 APP 的核心数据层
 * 加载 CSV → 筛选 → 排序 → 分页，全部在内存完成
 */
export const useHouseStore = defineStore('house', () => {
  // ========== 原始数据 ==========
  const rawHouses = ref<House[]>([])
  const loading = ref(false)
  const loadError = ref('')

  // ========== UI 状态 ==========
  const currentDistrict = ref('全部')
  const searchQuery = ref('')
  const currentPage = ref(1)
  const pageSize = ref(20)

  // ========== 筛选条件 ==========
  const filters = ref<FilterOptions>({
    priceMin: null,
    priceMax: null,
    areaMin: null,
    areaMax: null,
    yearMin: null,
    yearMax: null,
    selectedTags: [],
    orientation: '',
  })

  // ========== 排序 ==========
  const sortField = ref<SortField>('price_wan')
  const sortOrder = ref<SortOrder>('asc')

  // ========== 计算属性：区域列表 ==========
  const districts = computed(() => {
    const list = extractDistricts(rawHouses.value)
    return ['全部', ...list]
  })

  // ========== 计算属性：可用标签 ==========
  const availableTags = computed(() => extractAllTags(rawHouses.value))

  // ========== 计算属性：筛选 ==========
  const filteredHouses = computed(() => {
    return filterHouses(rawHouses.value, filters.value, currentDistrict.value, searchQuery.value)
  })

  // ========== 计算属性：排序 ==========
  const sortedHouses = computed(() => {
    return sortHouses(filteredHouses.value, sortField.value, sortOrder.value)
  })

  // ========== 计算属性：分页 ==========
  const totalCount = computed(() => filteredHouses.value.length)

  const totalPages = computed(() => {
    if (totalCount.value === 0) return 1
    return Math.ceil(totalCount.value / pageSize.value)
  })

  const paginatedHouses = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value
    const end = start + pageSize.value
    return sortedHouses.value.slice(start, end)
  })

  // ========== 按 URL 查找房源（供收藏页和详情页使用） ==========
  function getHouseByUrl(url: string): House | undefined {
    return rawHouses.value.find((h) => h.url === url)
  }

  // ========== 加载 CSV 数据 ==========
  async function loadCSV(): Promise<void> {
    if (rawHouses.value.length > 0) return // 避免重复加载

    loading.value = true
    loadError.value = ''

    // 尝试多个路径加载 CSV（兼容不同部署环境）
    const csvPaths = ['/cq_house_merged.csv', '/public/cq_house_merged.csv']
    let csvText = ''

    for (const path of csvPaths) {
      try {
        const response = await fetch(path)
        if (response.ok) {
          csvText = await response.text()
          if (csvText.includes('title,total_price')) break
        }
      } catch {
        // 尝试下一个路径
      }
    }

    if (csvText) {
      rawHouses.value = parseCSV(csvText)
      console.log(`[HouseFinder] 成功加载 ${rawHouses.value.length} 条房源数据`)
    } else {
      loadError.value = '数据加载失败: 未找到 cq_house_merged.csv，请确保该文件在 public/ 目录中'
      console.error('[HouseFinder] CSV 文件未找到')
    }

    loading.value = false
  }

  /** 设置区域，同时重置页码 */
  function setDistrict(district: string) {
    currentDistrict.value = district
    currentPage.value = 1
  }

  /** 设置搜索关键词 */
  function setSearchQuery(query: string) {
    searchQuery.value = query
    currentPage.value = 1
  }

  /** 更新筛选条件 */
  function setFilters(newFilters: Partial<FilterOptions>) {
    Object.assign(filters.value, newFilters)
    currentPage.value = 1
  }

  /** 重置所有筛选条件 */
  function resetFilters() {
    filters.value = {
      priceMin: null,
      priceMax: null,
      areaMin: null,
      areaMax: null,
      yearMin: null,
      yearMax: null,
      selectedTags: [],
      orientation: '',
    }
    currentPage.value = 1
  }

  /** 设置排序 */
  function setSort(field: SortField, order: SortOrder) {
    sortField.value = field
    sortOrder.value = order
    currentPage.value = 1
  }

  /** 直接切换排序方向（同一字段快捷切换） */
  function toggleSortOrder(field: SortField) {
    if (sortField.value === field) {
      sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
    } else {
      sortField.value = field
      sortOrder.value = 'asc'
    }
    currentPage.value = 1
  }

  /** 设置页码 */
  function setPage(page: number) {
    if (page >= 1 && page <= totalPages.value) {
      currentPage.value = page
    }
  }

  /** 设置每页数量 */
  function setPageSize(size: number) {
    pageSize.value = size
    currentPage.value = 1
  }

  return {
    // 状态
    rawHouses,
    loading,
    loadError,
    currentDistrict,
    searchQuery,
    currentPage,
    pageSize,
    filters,
    sortField,
    sortOrder,
    // 计算属性
    districts,
    availableTags,
    filteredHouses,
    sortedHouses,
    paginatedHouses,
    totalCount,
    totalPages,
    // 方法
    loadCSV,
    setDistrict,
    setSearchQuery,
    setFilters,
    resetFilters,
    setSort,
    toggleSortOrder,
    setPage,
    setPageSize,
    getHouseByUrl,
  }
})
