<template>
  <div class="pagination" v-if="totalPages > 0">
    <div class="page-info">
      共 {{ totalCount }} 套
    </div>

    <div class="page-controls">
      <n-button
        size="tiny"
        :disabled="currentPage <= 1"
        @click="$emit('change', currentPage - 1)"
      >
        &lt;
      </n-button>

      <template v-for="p in displayPages" :key="p">
        <n-button
          v-if="p !== '...'"
          size="tiny"
          :type="p === currentPage ? 'primary' : 'default'"
          @click="$emit('change', p as number)"
        >
          {{ p }}
        </n-button>
        <span v-else class="page-ellipsis">...</span>
      </template>

      <n-button
        size="tiny"
        :disabled="currentPage >= totalPages"
        @click="$emit('change', currentPage + 1)"
      >
        &gt;
      </n-button>
    </div>

    <div class="page-size-selector">
      <n-select
        v-model:value="localPageSize"
        :options="pageSizeOptions"
        size="tiny"
        style="width: 70px"
        @update:value="$emit('sizeChange', $event)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { NButton, NSelect } from 'naive-ui'

const props = defineProps<{
  currentPage: number
  totalPages: number
  totalCount: number
  pageSize: number
}>()

defineEmits<{
  change: [page: number]
  sizeChange: [size: number]
}>()

const localPageSize = ref(props.pageSize)

const pageSizeOptions = [
  { label: '20条/页', value: 20 },
  { label: '30条/页', value: 30 },
  { label: '50条/页', value: 50 },
]

/** 智能页码显示（最多显示 7 个页码） */
const displayPages = computed(() => {
  const total = props.totalPages
  const current = props.currentPage

  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const pages: (number | string)[] = []

  // 始终显示第一页
  pages.push(1)

  if (current > 3) {
    pages.push('...')
  }

  // 当前页前后各 1 页
  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  if (current < total - 2) {
    pages.push('...')
  }

  // 始终显示最后一页
  if (total > 1) {
    pages.push(total)
  }

  return pages
})
</script>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  background: #fff;
  border-top: 1px solid #eee;
  flex-wrap: wrap;
  gap: 8px;
}

.page-info {
  font-size: 12px;
  color: #999;
  white-space: nowrap;
}

.page-controls {
  display: flex;
  align-items: center;
  gap: 4px;
}

.page-ellipsis {
  font-size: 12px;
  color: #999;
  padding: 0 2px;
}

.page-size-selector {
  flex-shrink: 0;
}
</style>
