<template>
  <div class="filter-panel">
    <div class="filter-header" @click="expanded = !expanded">
      <span class="filter-title">🔍 筛选条件</span>
      <span class="filter-toggle">{{ expanded ? '收起 ▲' : '展开 ▼' }}</span>
    </div>

    <div v-show="expanded" class="filter-body">
      <!-- 总价范围 -->
      <div class="filter-row">
        <label class="filter-label">总价（万元）</label>
        <div class="range-inputs">
          <n-input-number
            v-model:value="localFilters.priceMin"
            :min="0"
            placeholder="最低"
            size="small"
            class="range-input"
          />
          <span class="range-sep">—</span>
          <n-input-number
            v-model:value="localFilters.priceMax"
            :min="0"
            placeholder="最高"
            size="small"
            class="range-input"
          />
        </div>
      </div>

      <!-- 面积范围 -->
      <div class="filter-row">
        <label class="filter-label">面积（㎡）</label>
        <div class="range-inputs">
          <n-input-number
            v-model:value="localFilters.areaMin"
            :min="0"
            placeholder="最小"
            size="small"
            class="range-input"
          />
          <span class="range-sep">—</span>
          <n-input-number
            v-model:value="localFilters.areaMax"
            :min="0"
            placeholder="最大"
            size="small"
            class="range-input"
          />
        </div>
      </div>

      <!-- 建造年份 -->
      <div class="filter-row">
        <label class="filter-label">建造年份</label>
        <div class="range-inputs">
          <n-input-number
            v-model:value="localFilters.yearMin"
            :min="1900"
            :max="2030"
            placeholder="最早"
            size="small"
            class="range-input"
          />
          <span class="range-sep">—</span>
          <n-input-number
            v-model:value="localFilters.yearMax"
            :min="1900"
            :max="2030"
            placeholder="最晚"
            size="small"
            class="range-input"
          />
        </div>
      </div>

      <!-- 朝向 -->
      <div class="filter-row">
        <label class="filter-label">朝向</label>
        <n-select
          v-model:value="localFilters.orientation"
          :options="orientationOptions"
          placeholder="不限"
          size="small"
          class="filter-select"
        />
      </div>

      <!-- 标签多选 -->
      <div class="filter-row">
        <label class="filter-label">标签</label>
        <div class="tag-group">
          <n-tag
            v-for="tag in allTags"
            :key="tag"
            :type="localFilters.selectedTags.includes(tag) ? 'success' : 'default'"
            :checkable="true"
            :checked="localFilters.selectedTags.includes(tag)"
            size="small"
            class="filter-tag"
            @click="toggleTag(tag)"
          >
            {{ tag }}
          </n-tag>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="filter-actions">
        <n-button size="small" @click="applyFilters" type="primary">应用筛选</n-button>
        <n-button size="small" @click="resetFilters">重置</n-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, reactive } from 'vue'
import { NInputNumber, NSelect, NTag, NButton } from 'naive-ui'
import type { FilterOptions } from '@/types/house'

const props = defineProps<{
  filters: FilterOptions
  allTags: string[]
}>()

const emit = defineEmits<{
  apply: [filters: FilterOptions]
  reset: []
}>()

const expanded = ref(false)

const orientationOptions = [
  { label: '不限', value: '' },
  { label: '东', value: '东' },
  { label: '西', value: '西' },
  { label: '南', value: '南' },
  { label: '北', value: '北' },
  { label: '东南', value: '东南' },
  { label: '东北', value: '东北' },
  { label: '西南', value: '西南' },
  { label: '西北', value: '西北' },
  { label: '南北通透', value: '南北通透' },
]

// 本地副本，避免直接修改 props
const localFilters = reactive<FilterOptions>({
  priceMin: null,
  priceMax: null,
  areaMin: null,
  areaMax: null,
  yearMin: null,
  yearMax: null,
  selectedTags: [],
  orientation: '',
})

// 同步外部筛选条件到本地
watch(
  () => props.filters,
  (val) => {
    Object.assign(localFilters, val)
  },
  { deep: true, immediate: true }
)

function toggleTag(tag: string) {
  const idx = localFilters.selectedTags.indexOf(tag)
  if (idx >= 0) {
    localFilters.selectedTags.splice(idx, 1)
  } else {
    localFilters.selectedTags.push(tag)
  }
}

function applyFilters() {
  emit('apply', { ...localFilters })
}

function resetFilters() {
  localFilters.priceMin = null
  localFilters.priceMax = null
  localFilters.areaMin = null
  localFilters.areaMax = null
  localFilters.yearMin = null
  localFilters.yearMax = null
  localFilters.selectedTags = []
  localFilters.orientation = ''
  emit('reset')
}
</script>

<style scoped>
.filter-panel {
  background: #fff;
  border-bottom: 1px solid #eee;
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  cursor: pointer;
  user-select: none;
}

.filter-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.filter-toggle {
  font-size: 12px;
  color: #999;
}

.filter-body {
  padding: 0 12px 12px;
}

.filter-row {
  margin-bottom: 10px;
}

.filter-label {
  display: block;
  font-size: 13px;
  color: #666;
  margin-bottom: 4px;
}

.range-inputs {
  display: flex;
  align-items: center;
  gap: 8px;
}

.range-input {
  flex: 1;
}

.range-sep {
  color: #999;
  font-size: 13px;
}

.filter-select {
  width: 100%;
}

.tag-group {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.filter-tag {
  cursor: pointer;
}

.filter-actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}
</style>
