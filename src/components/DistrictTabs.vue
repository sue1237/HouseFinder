<template>
  <div class="district-tabs">
    <div class="tabs-scroll">
      <div
        v-for="d in districts"
        :key="d"
        class="tab-item"
        :class="{ active: d === currentDistrict }"
        @click="$emit('select', d)"
      >
        {{ d }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  districts: string[]
  currentDistrict: string
}>()

defineEmits<{
  select: [district: string]
}>()
</script>

<style scoped>
.district-tabs {
  background: #fff;
  border-bottom: 1px solid #eee;
  padding: 4px 0;
}

.tabs-scroll {
  display: flex;
  overflow-x: auto;
  gap: 4px;
  padding: 0 12px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.tabs-scroll::-webkit-scrollbar {
  display: none;
}

.tab-item {
  flex-shrink: 0;
  padding: 6px 14px;
  border-radius: 16px;
  font-size: 13px;
  color: #666;
  background: #f5f5f5;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s;
  user-select: none;
}

.tab-item.active {
  color: #fff;
  background: #4caf50;
  font-weight: 500;
}
</style>
