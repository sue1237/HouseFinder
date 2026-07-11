<template>
  <div class="search-bar">
    <n-input
      v-model:value="searchText"
      type="text"
      placeholder="搜索标题或小区名..."
      clearable
      round
      size="small"
      @update:value="onSearch"
    >
      <template #prefix>
        <span style="font-size: 14px">🔍</span>
      </template>
    </n-input>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { NInput } from 'naive-ui'

const emit = defineEmits<{
  search: [query: string]
}>()

const searchText = ref('')

function onSearch(val: string) {
  emit('search', val)
}
</script>

<style scoped>
.search-bar {
  padding: 8px 12px;
  background: #fff;
}
</style>
