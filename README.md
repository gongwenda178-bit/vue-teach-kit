# Galgame 图鉴

一个简单的视觉小说作品介绍网站，前端课程设计作业。

技术栈：Vue 3 + Vite + Vue Router

## 怎么运行

```bash
npm install
npm run dev
```

浏览器打开 <http://localhost:5173>。

打包：

```bash
npm run build
```

## 功能

- 作品列表
- 按关键词搜索
- 按标签筛选
- 作品详情页
- 图片画廊，点击图片可以放大查看
- 详情页可以切换到上一部 / 下一部

## 目录结构

```
src/
├─ main.js              程序入口
├─ App.vue              顶部导航 + 页面内容 + 页脚
├─ router/index.js      路由配置
├─ styles/main.css      全局样式
├─ data/games.js        作品数据
├─ components/
│  ├─ GameCard.vue      作品卡片
│  ├─ GameImage.vue     图片（加载失败时显示灰色占位块）
│  └─ Lightbox.vue      查看大图
└─ views/
   ├─ HomeView.vue      首页：列表 + 搜索 + 标签筛选
   ├─ DetailView.vue    详情页
   └─ GalleryView.vue   画廊页
```

## 图片

每个作品的图片放在 `public/images/<作品 id>/` 下：

```
cover.jpg     封面，600×800（3:4）
cg-01.jpg     画廊截图，1280×720（16:9）
cg-02.jpg
cg-03.jpg
```

12 个作品文件夹都已经放好图片。想替换的话，按同样的文件名覆盖即可，不需要改代码。

图片来源见 `public/images/sources.txt`。图片版权归各作品原公司所有，仅用于课程作业展示。

## 修改内容

- 加作品：在 `src/data/games.js` 的 `games` 数组里加一个对象
- 改站名：`index.html` 的 `<title>` 和 `src/App.vue` 里的文字
