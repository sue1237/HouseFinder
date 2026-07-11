<template>
  <n-config-provider :theme="themeProvider">
    <n-message-provider>
      <div class="app-container">
        <!-- 主内容区 -->
        <div class="app-content">
          <router-view v-slot="{ Component }">
            <transition name="page-fade" mode="out-in">
              <component :is="Component" />
            </transition>
          </router-view>
        </div>

        <!-- 底部 TabBar -->
        <div class="bottom-tabbar" v-show="showTabBar">
          <div
            v-for="tab in tabs"
            :key="tab.key"
            class="tabbar-item"
            :class="{ active: activeTab === tab.key }"
            @click="switchTab(tab.key)"
          >
            <span class="tab-icon">{{ tab.icon }}</span>
            <span class="tab-label">{{ tab.label }}</span>
          </div>
        </div>
      </div>
    </n-message-provider>
  </n-config-provider>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { NConfigProvider, NMessageProvider } from 'naive-ui'
import { useSettingStore } from '@/stores/setting'

const router = useRouter()
const route = useRoute()
const settingStore = useSettingStore()

// 主题
const themeProvider = computed(() => {
  // Naive UI 主题可以为 null（默认浅色）
  return null
})

// 底部导航项
const tabs = [
  { key: 'home', label: '房源', icon: '🏠' },
  { key: 'favorites', label: '收藏', icon: '❤️' },
  { key: 'settings', label: '设置', icon: '⚙️' },
]

// 当前激活的 Tab
const activeTab = computed(() => {
  const tab = route.meta?.tab
  return typeof tab === 'string' ? tab : 'home'
})

// 是否显示底部 TabBar（详情页不显示）
const showTabBar = computed(() => {
  return route.name !== 'Detail'
})

function switchTab(key: string) {
  switch (key) {
    case 'home':
      router.push({ name: 'Home' })
      break
    case 'favorites':
      router.push({ name: 'Favorites' })
      break
    case 'settings':
      router.push({ name: 'Settings' })
      break
  }
}
</script>

<style>
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC',
    'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial,
    sans-serif;
  font-size: 14px;
  color: #333;
  background: #f5f5f5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  -webkit-tap-highlight-color: transparent;
}

#app {
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}

/* 页面切换动画 */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.15s ease;
}

.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}
</style>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-content {
  flex: 1;
  overflow-y: auto;
}

/* ========== 底部 TabBar ========== */
.bottom-tabbar {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 480px;
  display: flex;
  background: #fff;
  border-top: 1px solid #eee;
  padding-bottom: env(safe-area-inset-bottom, 0);
  z-index: 100;
}

.tabbar-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 6px 0;
  cursor: pointer;
  color: #999;
  transition: color 0.2s;
  user-select: none;
}

.tabbar-item.active {
  color: #4caf50;
}

.tab-icon {
  font-size: 18px;
  line-height: 1;
}

.tab-label {
  font-size: 11px;
  margin-top: 2px;
}
</style>
