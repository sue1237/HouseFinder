<template>
  <div class="house-card">
    <!-- 左侧图片 -->
    <div class="card-image" @click="goDetail">
      <div class="image-placeholder">
        <span v-if="house.title.includes('【')" class="price-badge">
          {{ extractPriceBadge(house.title) }}
        </span>
        <span v-else class="default-icon">🏠</span>
      </div>
    </div>

    <!-- 右侧信息 -->
    <div class="card-info" @click="goDetail">
      <div class="info-title">{{ cleanTitle(house.title) }}</div>

      <div class="info-tags">
        <span v-if="house.layout" class="info-tag">{{ house.layout }}</span>
        <span class="info-tag">{{ house.area }}</span>
        <span v-if="house.orientation" class="info-tag">{{ house.orientation }}</span>
      </div>

      <div class="info-detail">
        <span v-if="house.floor">{{ house.floor }}</span>
        <span v-if="house.building_year">{{ house.building_year }}</span>
      </div>

      <!-- 标签 -->
      <div v-if="house.tags.length > 0" class="info-feature-tags">
        <span v-for="tag in house.tags.slice(0, 4)" :key="tag" class="feature-tag">{{ tag }}</span>
        <span v-if="house.tags.length > 4" class="feature-tag more">+{{ house.tags.length - 4 }}</span>
      </div>

      <!-- 备注 -->
      <div v-if="noteText" class="info-note">📝 {{ noteText }}</div>
    </div>

    <!-- 价格区 -->
    <div class="card-price">
      <div class="price-total" @click="goDetail">
        <span class="price-value">{{ house.total_price || '暂无' }}</span>
      </div>
      <div v-if="house.unit_price" class="price-unit">{{ house.unit_price }}</div>

      <div class="card-actions">
        <n-button size="tiny" type="primary" ghost @click="goDetail">详情</n-button>
        <n-button size="tiny" :type="isFav ? 'warning' : 'default'" ghost @click="toggleFav">
          {{ isFav ? '已收藏' : '收藏' }}
        </n-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { NButton } from 'naive-ui'
import type { House } from '@/types/house'
import { useFavoriteStore } from '@/stores/favorite'

const props = defineProps<{
  house: House
}>()

const router = useRouter()
const favStore = useFavoriteStore()

const isFav = computed(() => favStore.isFavorite(props.house.url))
const noteText = computed(() => favStore.getNote(props.house.url))

/** 从标题中提取价格标签 */
function extractPriceBadge(title: string): string {
  const match = title.match(/【(.+?)】/)
  return match ? match[1] : ''
}

/** 清理标题，移除价格标签前缀 */
function cleanTitle(title: string): string {
  return title.replace(/^【.+?】\s*\/\s*/, '').trim()
}

function goDetail() {
  const encodedUrl = encodeURIComponent(props.house.url)
  router.push({ name: 'Detail', query: { url: encodedUrl } })
}

function toggleFav() {
  favStore.toggleFavorite(props.house.url)
}
</script>

<style scoped>
.house-card {
  display: flex;
  padding: 12px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  gap: 10px;
}

.card-image {
  width: 110px;
  height: 85px;
  flex-shrink: 0;
  cursor: pointer;
}

.image-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.price-badge {
  background: rgba(255, 77, 79, 0.85);
  color: #fff;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 3px;
  font-weight: 500;
}

.default-icon {
  font-size: 28px;
  opacity: 0.5;
}

.card-info {
  flex: 1;
  min-width: 0;
  cursor: pointer;
}

.info-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 4px;
}

.info-tags {
  display: flex;
  gap: 6px;
  margin-bottom: 2px;
}

.info-tag {
  font-size: 12px;
  color: #666;
  background: #f5f5f5;
  padding: 1px 6px;
  border-radius: 3px;
}

.info-detail {
  font-size: 12px;
  color: #999;
  display: flex;
  gap: 8px;
  margin-bottom: 4px;
}

.info-feature-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.feature-tag {
  font-size: 11px;
  color: #4caf50;
  background: #e8f5e9;
  padding: 1px 5px;
  border-radius: 3px;
}

.feature-tag.more {
  color: #999;
  background: #f5f5f5;
}

.info-note {
  font-size: 11px;
  color: #ff9800;
  margin-top: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-price {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-start;
}

.price-total {
  cursor: pointer;
}

.price-value {
  font-size: 16px;
  font-weight: 600;
  color: #ff4d4f;
}

.price-unit {
  font-size: 11px;
  color: #999;
  margin-bottom: 8px;
}

.card-actions {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: flex-end;
}
</style>
