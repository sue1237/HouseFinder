<template>
  <div class="setting-page">
    <div class="setting-header">
      <span class="header-title">⚙️ 设置</span>
    </div>

    <div class="setting-section">
      <div class="section-title">分页设置</div>
      <div class="setting-item">
        <label>每页显示数量</label>
        <n-select
          v-model:value="pageSize"
          :options="pageSizeOptions"
          style="width: 120px"
          size="small"
          @update:value="onPageSizeChange"
        />
      </div>
    </div>

    <div class="setting-section">
      <div class="section-title">默认排序</div>
      <div class="setting-item">
        <label>排序字段</label>
        <n-select
          v-model:value="sortField"
          :options="sortFieldOptions"
          style="width: 120px"
          size="small"
          @update:value="onSortChange"
        />
      </div>
      <div class="setting-item">
        <label>排序方向</label>
        <div class="sort-order-toggle">
          <n-button
            size="small"
            :type="sortOrder === 'asc' ? 'primary' : 'default'"
            @click="onOrderChange('asc')"
          >
            升序 ↑
          </n-button>
          <n-button
            size="small"
            :type="sortOrder === 'desc' ? 'primary' : 'default'"
            @click="onOrderChange('desc')"
          >
            降序 ↓
          </n-button>
        </div>
      </div>
    </div>

    <div class="setting-section">
      <div class="section-title">主题</div>
      <div class="setting-item">
        <label>当前主题</label>
        <n-switch
          :value="settingStore.theme === 'dark'"
          @update:value="settingStore.toggleTheme()"
        >
          <template #checked>🌙 深色</template>
          <template #unchecked>☀️ 浅色</template>
        </n-switch>
      </div>
    </div>

    <div class="setting-section">
      <div class="section-title">关于</div>
      <div class="about-info">
        <p>HouseFinder v1.0.0</p>
        <p>二手房源筛选工具</p>
        <p>数据来源：安居客</p>
      </div>
    </div>

    <div class="bottom-spacer" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { NSelect, NButton, NSwitch } from 'naive-ui'
import { useSettingStore } from '@/stores/setting'
import type { SortField, SortOrder } from '@/types/house'

const settingStore = useSettingStore()

const pageSize = ref(settingStore.pageSize)
const sortField = ref<SortField>(settingStore.defaultSortField)
const sortOrder = ref<SortOrder>(settingStore.defaultSortOrder)

const pageSizeOptions = [
  { label: '20 条/页', value: 20 },
  { label: '30 条/页', value: 30 },
  { label: '50 条/页', value: 50 },
]

const sortFieldOptions = [
  { label: '总价', value: 'price_wan' },
  { label: '单价', value: 'unit_price_num' },
  { label: '面积', value: 'area_m2' },
  { label: '房龄', value: 'building_year_num' },
]

function onPageSizeChange(size: number) {
  settingStore.setPageSize(size)
}

function onSortChange(field: SortField) {
  settingStore.setDefaultSort(field, sortOrder.value)
}

function onOrderChange(order: SortOrder) {
  sortOrder.value = order
  settingStore.setDefaultSort(sortField.value, order)
}
</script>

<style scoped>
.setting-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.setting-header {
  padding: 12px;
  background: #fff;
  border-bottom: 1px solid #eee;
}

.header-title {
  font-size: 15px;
  font-weight: 500;
  color: #333;
}

.setting-section {
  margin: 10px 12px;
  background: #fff;
  border-radius: 8px;
  padding: 12px;
}

.section-title {
  font-size: 13px;
  font-weight: 500;
  color: #999;
  margin-bottom: 10px;
  text-transform: uppercase;
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 14px;
  color: #333;
}

.setting-item + .setting-item {
  border-top: 1px solid #f5f5f5;
}

.sort-order-toggle {
  display: flex;
  gap: 6px;
}

.about-info {
  font-size: 13px;
  color: #999;
  line-height: 1.8;
}

.about-info p {
  margin: 0;
}

.bottom-spacer {
  height: 60px;
}
</style>
