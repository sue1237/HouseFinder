<template>
  <div class="detail-page">
    <!-- 顶栏 -->
    <div class="detail-header">
      <n-button text @click="goBack" class="back-btn">
        ← 返回
      </n-button>
      <span class="header-title">房源详情</span>
      <n-button
        size="small"
        :type="isFav ? 'warning' : 'default'"
        ghost
        @click="toggleFav"
      >
        {{ isFav ? '已收藏' : '收藏' }}
      </n-button>
    </div>

    <!-- 无效链接 -->
    <div v-if="!houseUrl" class="no-url">
      <p>无效的房源链接</p>
    </div>

    <template v-else>
      <!-- 房源信息摘要 -->
      <div v-if="house" class="house-summary">
        <div class="summary-title">{{ cleanTitle(house.title) }}</div>
        <div class="summary-row">
          <span class="summary-price">{{ house.total_price || '暂无' }}</span>
          <span v-if="house.unit_price" class="summary-unit">{{ house.unit_price }}</span>
        </div>
        <div class="summary-tags">
          <span v-if="house.layout" class="s-tag">{{ house.layout }}</span>
          <span class="s-tag">{{ house.area }}</span>
          <span v-if="house.orientation" class="s-tag">{{ house.orientation }}</span>
          <span v-if="house.floor" class="s-tag">{{ house.floor }}</span>
          <span v-if="house.building_year" class="s-tag">{{ house.building_year }}</span>
        </div>
        <div v-if="house.tags.length > 0" class="summary-feature-tags">
          <span v-for="tag in house.tags" :key="tag" class="f-tag">{{ tag }}</span>
        </div>
      </div>

      <!-- 操作区 -->
      <div class="action-area">
        <n-button type="primary" block @click="openExternal" :loading="opening">
          🌐 在浏览器中查看原始页面
        </n-button>
        <p class="action-hint">点击上方按钮在系统浏览器或应用内打开安居客详情页</p>
      </div>

      <!-- iframe 降级（仅开发环境） -->
      <div v-if="!isNative" class="iframe-container">
        <div class="iframe-label">网页预览（开发模式）</div>
        <iframe
          :src="houseUrl"
          class="detail-iframe"
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          loading="lazy"
          referrerpolicy="no-referrer"
        />
      </div>
    </template>

    <!-- 备注区域 -->
    <div class="note-section">
      <div class="note-header">📝 备注</div>
      <n-input
        v-model:value="noteText"
        type="textarea"
        placeholder="添加备注，例如：交通方便、装修一般、准备实地看看..."
        :autosize="{ minRows: 2, maxRows: 5 }"
        size="small"
        @blur="saveNote"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { NButton, NInput } from 'naive-ui'
import { useFavoriteStore } from '@/stores/favorite'
import { useHouseStore } from '@/stores/house'
import type { House } from '@/types/house'

const route = useRoute()
const router = useRouter()
const favStore = useFavoriteStore()
const houseStore = useHouseStore()

const opening = ref(false)

// 检测是否运行在 Capacitor 原生环境
const isNative = computed(() => {
  try {
    return !!(window as any).Capacitor?.isNative?.()
  } catch {
    return false
  }
})

// 从 query 参数读取 URL
const houseUrl = computed(() => {
  const encoded = route.query.url
  if (typeof encoded === 'string') {
    try {
      return decodeURIComponent(encoded)
    } catch {
      return ''
    }
  }
  return ''
})

// 从 HouseStore 查找房源信息
const house = computed<House | undefined>(() => {
  return houseStore.getHouseByUrl(houseUrl.value)
})

const isFav = computed(() => favStore.isFavorite(houseUrl.value))
const noteText = ref(favStore.getNote(houseUrl.value))

/** 清理标题 */
function cleanTitle(title: string): string {
  return title.replace(/^【.+?】\s*\/\s*/, '').trim()
}

/** 使用 Capacitor Browser 插件打开外部链接 */
async function openExternal() {
  if (!houseUrl.value) return

  opening.value = true

  try {
    // 尝试使用 Capacitor Browser 插件
    if (isNative.value) {
      const { Browser } = await import('@capacitor/browser')
      await Browser.open({ url: houseUrl.value })
    } else {
      // 开发环境降级：新标签页打开
      window.open(houseUrl.value, '_blank')
    }
  } catch (err) {
    console.error('[HouseFinder] 打开链接失败:', err)
    // 最终降级：window.open
    window.open(houseUrl.value, '_blank')
  } finally {
    opening.value = false
  }
}

function toggleFav() {
  favStore.toggleFavorite(houseUrl.value)
}

function saveNote() {
  favStore.setNote(houseUrl.value, noteText.value)
}

function goBack() {
  router.back()
}
</script>

<style scoped>
.detail-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f5f5f5;
}

.detail-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: #fff;
  border-bottom: 1px solid #eee;
  flex-shrink: 0;
}

.back-btn {
  font-size: 14px;
  color: #4caf50;
}

.header-title {
  font-size: 15px;
  font-weight: 500;
  color: #333;
}

.no-url {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
}

/* 房源摘要 */
.house-summary {
  padding: 12px;
  background: #fff;
  border-bottom: 1px solid #eee;
}

.summary-title {
  font-size: 15px;
  font-weight: 500;
  color: #333;
  line-height: 1.4;
  margin-bottom: 6px;
}

.summary-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 8px;
}

.summary-price {
  font-size: 20px;
  font-weight: 600;
  color: #ff4d4f;
}

.summary-unit {
  font-size: 12px;
  color: #999;
}

.summary-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
}

.s-tag {
  font-size: 12px;
  color: #666;
  background: #f5f5f5;
  padding: 2px 8px;
  border-radius: 3px;
}

.summary-feature-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.f-tag {
  font-size: 11px;
  color: #4caf50;
  background: #e8f5e9;
  padding: 1px 6px;
  border-radius: 3px;
}

/* 操作区 */
.action-area {
  padding: 20px 12px;
  text-align: center;
  background: #fff;
  border-bottom: 1px solid #eee;
}

.action-hint {
  font-size: 12px;
  color: #bbb;
  margin-top: 8px;
}

/* iframe 降级 */
.iframe-container {
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.iframe-label {
  font-size: 11px;
  color: #999;
  padding: 4px 12px;
  background: #fffed0;
  text-align: center;
}

.detail-iframe {
  flex: 1;
  width: 100%;
  border: none;
}

/* 备注 */
.note-section {
  padding: 10px 12px;
  background: #fff;
  border-top: 1px solid #eee;
  flex-shrink: 0;
}

.note-header {
  font-size: 13px;
  font-weight: 500;
  color: #333;
  margin-bottom: 6px;
}
</style>
