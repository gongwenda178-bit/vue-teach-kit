# 🌸 Galgame 图鉴

视觉小说 / Galgame 作品介绍站 —— 前端课程设计。

**技术栈**：Vue 3 + Vite + Vue Router
**视觉风格**：二次元粉紫渐变
**数据**：12 部真实作品（CLANNAD、Steins;Gate、白色相簿2、Fate/stay night 等）

---

## 一、怎么跑起来

项目文件已经全部写好了，但依赖还没装。打开终端，进到项目目录：

```bash
cd galgame-gallery

# 第一步：装依赖（会联网下载 vue / vite 等包，大约几十 MB）
npm install

# 第二步：启动开发服务器（会自动打开浏览器）
npm run dev
```

浏览器应该自动打开 <http://localhost:5173>。

**打包成静态文件**（交作业 / 答辩演示用）：

```bash
npm run build     # 结果输出到 dist/ 文件夹
npm run preview   # 本地预览打包后的效果
```

> ⚠️ 注意：打包后的 `dist/` 用的是 history 路由，直接双击 `index.html` 打开会 404。
> 必须用 `npm run preview` 或者放到支持重写的服务器上。

---

## 二、功能清单

| 功能 | 在哪 | 怎么实现的 |
| --- | --- | --- |
| 作品列表 | `/` | `v-for` 循环渲染 `GameCard` 组件，CSS Grid 自适应列数 |
| 搜索 | `/` 顶部 | `v-model` 双向绑定输入框 + `computed` 实时过滤 |
| 标签筛选 | `/` 标签行 | 点击切换选中态，多选时「命中任意一个」即算通过 |
| 空状态 | `/` 筛选无结果时 | `v-if / v-else` 切换 |
| 作品详情 | `/game/:id` | 动态路由 + `props: true`，URL 参数直接变成组件 prop |
| 图片画廊 | 详情页 / `/gallery` | 网格布局，点击打开灯箱 |
| 图片灯箱 | 全站 | `Teleport` 传送到 body，支持 ← → 翻页、Esc 关闭 |
| 上一部 / 下一部 | 详情页底部 | 数组下标循环取前后项 |
| 路由过渡动画 | 全局 | `<Transition>` + CSS |
| 图片懒加载 | 全局 | `<img loading="lazy">` |

---

## 三、目录结构

```
galgame-gallery/
├─ index.html              页面入口（Vue 应用挂载到 #app）
├─ vite.config.js          Vite 配置（端口、插件）
├─ package.json            依赖清单和 npm 脚本
├─ public/
│  └─ images/              图片放这里（见第六节）
└─ src/
   ├─ main.js              程序入口：创建应用、挂路由、挂全局样式
   ├─ App.vue              根组件：顶栏 + 路由出口 + 页脚
   ├─ router/
   │  └─ index.js          路由表 + 滚动行为 + 动态改标题
   ├─ styles/
   │  └─ main.css          全局样式：CSS 变量、重置、通用类
   ├─ data/
   │  └─ games.js          ★ 全部作品数据都在这个文件
   ├─ components/          可复用的组件
   │  ├─ GameCard.vue      列表页的一张卡片
   │  ├─ GameImage.vue     图片（加载失败自动显示占位图）
   │  ├─ TagChip.vue       标签小胶囊
   │  └─ Lightbox.vue      全屏看图灯箱
   └─ views/               一个路由对应一个页面
      ├─ HomeView.vue      首页：列表 + 搜索 + 筛选
      ├─ DetailView.vue    详情页
      └─ GalleryView.vue   画廊页
```

---

## 四、想改内容改哪里

### 加一部新作品

打开 `src/data/games.js`，往 `games` 数组里加一个对象就行：

```js
{
  id: 'your-game',              // 唯一，会出现在 URL 里：/game/your-game
  title: '作品名',
  titleJp: '日文原名',
  company: '制作公司',
  year: '2020',
  platform: 'PC',
  tags: ['泣系', 'SF'],          // 标签，会自动出现在首页的筛选行里
  oneLine: '一句话简介，显示在卡片上',
  description: '详情页的完整简介。',
  cover: '/images/your-game/cover.jpg',
  gallery: [
    { src: '/images/your-game/cg-01.jpg', caption: '图片说明' },
  ],
}
```

首页的标签筛选、画廊页的作品筛选按钮都是从数据自动算出来的，**不用手动维护**。

### 改配色

打开 `src/styles/main.css`，最上面 `:root` 里的 CSS 变量就是全部颜色：

```css
--pink: #ff8fc7;
--purple: #a78bfa;
```

改这两个值，全站（按钮、渐变文字、标签、阴影、滚动条）会一起变。

### 改站名

`index.html` 里的 `<title>`、`src/App.vue` 顶栏里的站名，以及 `src/router/index.js` 里改标题的逻辑。

---

## 五、答辩可能会被问到的点

**Q：为什么用组件拆分？**
`GameCard` / `TagChip` / `GameImage` / `Lightbox` 都是多处复用的。比如 `Lightbox` 在详情页和画廊页各用了一次，`GameImage` 用了 50 多次；`TagChip` 在首页筛选、卡片、详情页三处用法不同（靠 props 控制可点击 / 选中态）。改一处样式，所有地方同步生效。

**Q：搜索为什么用 `computed` 而不是 `watch`？**
`computed` 是声明式的——我只描述"结果长什么样"，Vue 自动追踪 `keyword` 和 `activeTags` 两个依赖并缓存；依赖没变就直接返回缓存，不重复计算。`watch` 是命令式的，还得额外维护一个 `result` ref 手动赋值。

**Q：动态路由怎么拿到 id 的？**
路由配置里写了 `path: '/game/:id'` 和 `props: true`，Vue Router 会把 URL 里那一段直接作为名为 `id` 的 prop 传给 `DetailView`。这样组件不用依赖 `$route`，更好测。

**Q：灯箱为什么用 `Teleport`？**
灯箱是全屏遮罩（`position: fixed`），但它在组件树里嵌套得比较深。如果某个祖先元素有 `transform` 或 `filter`，`fixed` 定位的参照系会被改变，遮罩就跑偏了。`Teleport to="body"` 直接把它挂到 `<body>` 下，绕开所有祖先的样式影响。同时打开时用 `document.body.style.overflow = 'hidden'` 锁住背景滚动。

**Q：占位图是怎么做的？**
`GameImage.vue` 监听 `<img>` 的 `@error` 事件，加载失败就把 `failed` 置为 `true`，`v-if` 切换到一块 CSS 渐变占位图。渐变色相是用图片说明文字做哈希算出来的，所以每张图颜色不同但稳定。这样即使一张图都没有，页面布局也不会塌。

**Q：路由的滚动行为？**
`scrollBehavior` 返回 `savedPosition || { top: 0 }`——点链接进新页面回到顶部，用浏览器后退键则还原之前滚动的位置。

---

## 六、换成真实图片

现在所有图片都是**占位图**（会自动显示渐变块 + 文字说明），所以项目直接就能跑出完整效果。

换真图的方法：在 `public/images/` 下按作品 id 建文件夹，文件名和 `src/data/games.js` 里写的路径对上就行。**不用改任何代码。**

```
public/images/
├─ clannad/           cover.jpg  cg-01.jpg  cg-02.jpg  cg-03.jpg
├─ steins-gate/       cover.jpg  cg-01.jpg  cg-02.jpg  cg-03.jpg
├─ white-album-2/     cover.jpg  cg-01.jpg  cg-02.jpg  cg-03.jpg
├─ fate-stay-night/   cover.jpg  cg-01.jpg  cg-02.jpg  cg-03.jpg
├─ saya-no-uta/       cover.jpg  cg-01.jpg  cg-02.jpg  cg-03.jpg
├─ atri/              cover.jpg  cg-01.jpg  cg-02.jpg  cg-03.jpg
├─ subahibi/          cover.jpg  cg-01.jpg  cg-02.jpg  cg-03.jpg
├─ grisaia/           cover.jpg  cg-01.jpg  cg-02.jpg  cg-03.jpg
├─ higurashi/         cover.jpg  cg-01.jpg  cg-02.jpg  cg-03.jpg
├─ umineko/           cover.jpg  cg-01.jpg  cg-02.jpg  cg-03.jpg
├─ little-busters/    cover.jpg  cg-01.jpg  cg-02.jpg  cg-03.jpg
└─ va11halla/         cover.jpg  cg-01.jpg  cg-02.jpg  cg-03.jpg
```

**尺寸建议**：`cover.jpg` 竖版 3:4（比如 600×800），`cg-0x.jpg` 横版 16:9（比如 1280×720）。图片会被 `object-fit: cover` 裁切填充，比例不一致也不会变形。

如果你的图片是 `.png` 或 `.webp`，直接改 `src/data/games.js` 里对应那条路径的后缀即可。

> 图片来源请自行确认版权。课程作业建议使用官方公开的宣传素材，并在页脚注明版权归属（页脚已经写了）。

---

## 七、数据准确性说明

`src/data/games.js` 里 12 部作品的**公司、年份、平台**是按公开资料填写的，但细节（尤其是早期作品的初版平台、多部作品的发售时间跨度）建议你答辩前再核对一遍官网或 Bangumi 词条，避免被问到细节时答不上来。

每部作品画廊里那三张图的 `caption`（比如"樱花坡道""学园祭的舞台"）是**为了配合占位图写的场景说明**，不是对官方某张具体 CG 的描述。换成真图后，记得把 `caption` 改成和你放的图对得上的文字。
