# HouseFinder - 二手房源筛选 APP

一款用于分析和筛选二手房源的 Android APP，数据来源于安居客。

## 技术栈

- Vue 3 + TypeScript (Composition API)
- Vite
- Pinia
- Vue Router
- Naive UI
- Capacitor (Android 打包)

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 准备数据

确保 `cq_house_merged.csv` 文件位于 `public/` 目录下：

```bash
# Windows (CMD)
copy cq_house_merged.csv public\cq_house_merged.csv

# Windows (PowerShell)
Copy-Item cq_house_merged.csv public\cq_house_merged.csv

# Mac / Linux / Git Bash
cp cq_house_merged.csv public/cq_house_merged.csv
```

### 3. 开发模式

```bash
npm run dev
```

浏览器访问 `http://localhost:3000`

### 4. 构建生产版本

```bash
npm run build
```

构建产物在 `dist/` 目录。

### 5. 打包 Android APK

```bash
npx cap sync android
```

然后在 Android Studio 中打开 `android/` 目录，构建 APK。

## 项目结构

```
src/
├── types/          # TypeScript 类型定义
│   └── house.ts
├── utils/          # 工具函数
│   ├── csv.ts      # CSV 解析
│   ├── filter.ts   # 房源筛选
│   ├── sort.ts     # 房源排序
│   └── storage.ts  # localStorage 读写
├── stores/         # Pinia 状态管理
│   ├── house.ts    # 房源数据 Store
│   ├── favorite.ts # 收藏 Store
│   └── setting.ts  # 设置 Store
├── router/         # Vue Router 路由
│   └── index.ts
├── components/     # 可复用组件
│   ├── DistrictTabs.vue
│   ├── SearchBar.vue
│   ├── FilterPanel.vue
│   ├── SortBar.vue
│   ├── HouseCard.vue
│   └── Pagination.vue
├── pages/          # 页面组件
│   ├── Home.vue
│   ├── Detail.vue
│   ├── Favorite.vue
│   └── Setting.vue
├── App.vue         # 根组件
└── main.ts         # 入口文件
```

## 功能特性

- 📊 **区域筛选**：按行政区划过滤房源
- 🔍 **模糊搜索**：按标题/小区名搜索
- 📐 **多维筛选**：总价、面积、房龄、朝向、标签
- 📈 **灵活排序**：支持价格、面积、房龄、单价排序
- 📄 **分页浏览**：20/30/50 条每页可切换
- ❤️ **收藏管理**：收藏心仪房源，支持取消
- 📝 **备注功能**：为每套房源添加个人备注
- 📱 **移动端适配**：专为 Android 手机设计
- 🔗 **详情查看**：内嵌 iframe 查看安居客原始页面
