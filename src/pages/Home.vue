<template>
  <div class="home-page">
    <!-- 加载状态 -->
    <div v-if="houseStore.loading" class="loading-state">
      <n-spin size="medium" />
      <p>正在加载房源数据...</p>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="houseStore.loadError" class="error-state">
      <p>😞 {{ houseStore.loadError }}</p>
      <n-button @click="houseStore.loadCSV()" type="primary" size="small">重试</n-button>
    </div>

    <!-- 正常内容 -->
    <template v-else>
      <!-- 区域 Tabs -->
      <DistrictTabs
        :districts="houseStore.districts"
        :currentDistrict="houseStore.currentDistrict"
        @select="houseStore.setDistrict($event)"
      />

      <!-- 搜索栏 -->
      <SearchBar @search="houseStore.setSearchQuery($event)" />

      <!-- 筛选面板 -->
      <FilterPanel
        :filters="houseStore.filters"
        :allTags="houseStore.availableTags"
        @apply="houseStore.setFilters($event)"
        @reset="houseStore.resetFilters()"
      />

      <!-- 排序栏 -->
      <SortBar
        :sortField="houseStore.sortField"
        :sortOrder="houseStore.sortOrder"
        @toggleSort="houseStore.toggleSortOrder($event)"
      />

      <!-- 结果统计 -->
      <div class="result-summary">
        共找到 <strong>{{ houseStore.totalCount }}</strong> 套房源
        （当前第 {{ houseStore.currentPage }}/{{ houseStore.totalPages }} 页）
      </div>

      <!-- 房源列表 -->
      <div class="house-list">
        <HouseCard
          v-for="house in houseStore.paginatedHouses"
          :key="house.url + house.title"
          :house="house"
        />
        <div v-if="houseStore.paginatedHouses.length === 0" class="empty-list">
          没有符合条件的房源，请调整筛选条件
        </div>
      </div>

      <!-- 分页 -->
      <Pagination
        v-if="houseStore.totalCount > 0"
        :currentPage="houseStore.currentPage"
        :totalPages="houseStore.totalPages"
        :totalCount="houseStore.totalCount"
        :pageSize="houseStore.pageSize"
        @change="houseStore.setPage($event)"
        @sizeChange="houseStore.setPageSize($event)"
      />

      <!-- 底部留白（给 TabBar 让位） -->
      <div class="bottom-spacer" />
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { NSpin, NButton } from 'naive-ui'
import { useHouseStore } from '@/stores/house'
import { useSettingStore } from '@/stores/setting'
import DistrictTabs from '@/components/DistrictTabs.vue'
import SearchBar from '@/components/SearchBar.vue'
import FilterPanel from '@/components/FilterPanel.vue'
import SortBar from '@/components/SortBar.vue'
import HouseCard from '@/components/HouseCard.vue'
import Pagination from '@/components/Pagination.vue'

const houseStore = useHouseStore()
const settingStore = useSettingStore()

onMounted(async () => {
  // 恢复用户偏好设置
  houseStore.pageSize = settingStore.pageSize
  houseStore.currentDistrict = settingStore.lastDistrict
  houseStore.sortField = settingStore.defaultSortField
  houseStore.sortOrder = settingStore.defaultSortOrder

  // 加载 CSV
  await houseStore.loadCSV()
})
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.loading-state,
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  gap: 12px;
  color: #666;
  font-size: 14px;
}

.result-summary {
  padding: 8px 12px;
  font-size: 12px;
  color: #999;
  background: #fff;
}

.house-list {
  background: #fff;
}

.empty-list {
  padding: 40px 12px;
  text-align: center;
  color: #999;
  font-size: 14px;
}

.bottom-spacer {
  height: 60px;
}
</style>
