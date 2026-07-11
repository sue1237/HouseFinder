<template>
  <div class="sort-bar">
    <div
      v-for="item in sortOptions"
      :key="item.field"
      class="sort-item"
      :class="{ active: item.field === sortField }"
      @click="$emit('toggleSort', item.field)"
    >
      <span class="sort-label">{{ item.label }}</span>
      <span v-if="item.field === sortField" class="sort-arrow">
        {{ sortOrder === 'asc' ? '↑' : '↓' }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SortField, SortOrder } from '@/types/house'

defineProps<{
  sortField: SortField
  sortOrder: SortOrder
}>()

defineEmits<{
  toggleSort: [field: SortField]
}>()

const sortOptions: { field: SortField; label: string }[] = [
  { field: 'price_wan', label: '总价' },
  { field: 'unit_price_num', label: '单价' },
  { field: 'area_m2', label: '面积' },
  { field: 'building_year_num', label: '房龄' },
]
</script>

<style scoped>
.sort-bar {
  display: flex;
  background: #fff;
  border-bottom: 1px solid #eee;
  padding: 0;
}

.sort-item {
  flex: 1;
  text-align: center;
  padding: 10px 0;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  user-select: none;
  position: relative;
  transition: color 0.2s;
}

.sort-item.active {
  color: #4caf50;
  font-weight: 500;
}

.sort-item:not(:last-child)::after {
  content: '';
  position: absolute;
  right: 0;
  top: 25%;
  height: 50%;
  width: 1px;
  background: #eee;
}

.sort-label {
  margin-right: 2px;
}

.sort-arrow {
  font-size: 11px;
}
</style>
