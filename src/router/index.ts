import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/pages/Home.vue'),
    meta: { title: '房源', tab: 'home' },
  },
  {
    path: '/detail',
    name: 'Detail',
    component: () => import('@/pages/Detail.vue'),
    meta: { title: '房源详情', tab: '' },
  },
  {
    path: '/favorites',
    name: 'Favorites',
    component: () => import('@/pages/Favorite.vue'),
    meta: { title: '收藏', tab: 'favorites' },
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('@/pages/Setting.vue'),
    meta: { title: '设置', tab: 'settings' },
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
