<template>
  <div class="favorite-page">
    <div class="favorite-header">
      <span class="header-title">❤️ 我的收藏（{{ favStore.favoriteCount }}）</span>
    </div>

    <div v-if="favoriteHouses.length === 0" class="empty-state">
      <p>还没有收藏房源</p>
      <p class="empty-hint">在房源列表中点击"收藏"按钮即可添加</p>
    </div>

    <div v-else class="house-list">
      <div v-for="house in favoriteHouses" :key="house.url" class="fav-item">
        <HouseCard :house="house" />
        <!-- 备注编辑 -->
        <div class="fav-note">
          <n-input
            v-model:value="noteInputs[house.url]"
            type="text"
            placeholder="添加备注..."
            size="tiny"
            @blur="saveNote(house.url)"
          />
        </div>
        <div class="fav-actions">
          <n-button size="tiny" type="error" ghost @click="removeFav(house.url)">
            取消收藏
          </n-button>
        </div>
      </div>
    </div>

    <!-- 底部留白 -->
    <div class="bottom-spacer" />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, onMounted } from 'vue'
import { NInput, NButton } from 'naive-ui'
import { useFavoriteStore } from '@/stores/favorite'
import { useHouseStore } from '@/stores/house'
import HouseCard from '@/components/HouseCard.vue'

const favStore = useFavoriteStore()
const houseStore = useHouseStore()

// 从全量数据中筛选出已收藏的房源
const favoriteHouses = computed(() => {
  return houseStore.rawHouses.filter((h) => favStore.isFavorite(h.url))
})

// 备注输入框绑定
const noteInputs = reactive<Record<string, string>>({})

// 初始化备注输入框的值
onMounted(() => {
  favoriteHouses.value.forEach((h) => {
    noteInputs[h.url] = favStore.getNote(h.url)
  })
})

function saveNote(url: string) {
  favStore.setNote(url, noteInputs[url] || '')
}

function removeFav(url: string) {
  favStore.removeFavorite(url)
}
</script>

<style scoped>
.favorite-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.favorite-header {
  padding: 12px;
  background: #fff;
  border-bottom: 1px solid #eee;
}

.header-title {
  font-size: 15px;
  font-weight: 500;
  color: #333;
}

.empty-state {
  padding: 60px 12px;
  text-align: center;
  color: #999;
  font-size: 14px;
}

.empty-hint {
  font-size: 12px;
  color: #bbb;
  margin-top: 8px;
}

.house-list {
  background: #fff;
}

.fav-item {
  border-bottom: 1px solid #f5f5f5;
}

.fav-note {
  padding: 0 12px 6px;
}

.fav-actions {
  padding: 0 12px 10px;
  text-align: right;
}

.bottom-spacer {
  height: 60px;
}
</style>
