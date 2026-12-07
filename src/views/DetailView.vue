<script setup>
/* -----------------------------------------------------------
   详情页：/game/:id
   -----------------------------------------------------------
   路由里配了 props: true，所以 URL 上的 :id 会直接变成 id 这个 prop。
   ----------------------------------------------------------- */
import { computed, ref } from 'vue'
import { findGame, games } from '../data/games.js'
import GameImage from '../components/GameImage.vue'
import TagChip from '../components/TagChip.vue'
import Lightbox from '../components/Lightbox.vue'

const props = defineProps({
  id: { type: String, required: true },
})

const game = computed(() => findGame(props.id))

/* —— 灯箱：-1 表示关闭，>=0 表示正在看第几张 —— */
const lightboxIndex = ref(-1)

const lightboxItems = computed(
  () => game.value?.gallery.map((g) => ({ src: g.src, caption: g.caption })) ?? []
)

/* —— 上一部 / 下一部（在数组里循环）—— */
const currentIndex = computed(() => games.findIndex((g) => g.id === props.id))

const prevGame = computed(() =>
  currentIndex.value === -1
    ? null
    : games[(currentIndex.value - 1 + games.length) % games.length]
)

const nextGame = computed(() =>
  currentIndex.value === -1 ? null : games[(currentIndex.value + 1) % games.length]
)
</script>

<template>
  <!-- 找不到作品时的兜底（比如手输了不存在的 id） -->
  <div v-if="!game" class="page wrap">
    <div class="notfound card">
      <div class="notfound-face">(´；ω；`)</div>
      <h1 class="notfound-title">没有找到这部作品</h1>
      <p class="notfound-sub">URL 里的 id 是「{{ id }}」，可能地址输错了。</p>
      <RouterLink to="/" class="btn btn-primary">← 返回作品列表</RouterLink>
    </div>
  </div>

  <div v-else class="page wrap">
    <!-- —— 面包屑 —— -->
    <nav class="crumb">
      <RouterLink to="/">作品列表</RouterLink>
      <span class="crumb-sep">/</span>
      <span class="crumb-cur">{{ game.title }}</span>
    </nav>

    <!-- —— 上半部分：封面 + 基本信息 —— -->
    <section class="hero">
      <div class="hero-cover card">
        <GameImage :src="game.cover" :alt="game.title" ratio="3 / 4" />
      </div>

      <div class="hero-info">
        <div class="hero-tags">
          <TagChip v-for="t in game.tags" :key="t" :label="t" />
        </div>

        <h1 class="hero-title grad-text">{{ game.title }}</h1>
        <p class="hero-jp">{{ game.titleJp }}</p>
        <p class="hero-one">{{ game.oneLine }}</p>

        <!-- 基本信息表 -->
        <dl class="meta">
          <div class="meta-row">
            <dt>制作公司</dt>
            <dd>{{ game.company }}</dd>
          </div>
          <div class="meta-row">
            <dt>发售年份</dt>
            <dd>{{ game.year }}</dd>
          </div>
          <div class="meta-row">
            <dt>平台</dt>
            <dd>{{ game.platform }}</dd>
          </div>
          <div class="meta-row">
            <dt>画廊</dt>
            <dd>{{ game.gallery.length }} 张</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- —— 作品简介 —— -->
    <section class="block card">
      <h2 class="block-title">作品简介</h2>
      <p class="block-text">{{ game.description }}</p>
    </section>

    <!-- —— 画廊 —— -->
    <section class="block">
      <div class="block-head">
        <h2 class="block-title">画廊</h2>
        <span class="block-hint">点图片放大 · 支持 ← → 翻页、Esc 关闭</span>
      </div>

      <div class="gal">
        <button
          v-for="(item, i) in game.gallery"
          :key="item.src"
          class="gal-item card"
          type="button"
          @click="lightboxIndex = i"
        >
          <GameImage :src="item.src" :alt="item.caption" ratio="16 / 9" />
          <span class="gal-cap">{{ item.caption }}</span>
          <span class="gal-zoom">⤢</span>
        </button>
      </div>
    </section>

    <!-- —— 上一部 / 下一部 —— -->
    <nav class="pager">
      <RouterLink v-if="prevGame" :to="`/game/${prevGame.id}`" class="pager-item card">
        <span class="pager-dir">← 上一部</span>
        <span class="pager-name">{{ prevGame.title }}</span>
      </RouterLink>
      <span v-else class="pager-item card is-disabled">
        <span class="pager-dir">← 上一部</span>
        <span class="pager-name">已经是最前了</span>
      </span>

      <RouterLink v-if="nextGame" :to="`/game/${nextGame.id}`" class="pager-item card is-end">
        <span class="pager-dir">下一部 →</span>
        <span class="pager-name">{{ nextGame.title }}</span>
      </RouterLink>
      <span v-else class="pager-item card is-disabled is-end">
        <span class="pager-dir">下一部 →</span>
        <span class="pager-name">已经是最后了</span>
      </span>
    </nav>

    <!-- 灯箱挂在这里，v-model 双向绑定索引 -->
    <Lightbox v-model="lightboxIndex" :items="lightboxItems" />
  </div>
</template>

<style scoped>
/* —— 面包屑 —— */
.crumb {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  color: var(--ink-faint);
  font-size: 13px;
}

.crumb a:hover {
  color: var(--pink-deep);
}

.crumb-sep {
  opacity: 0.5;
}

.crumb-cur {
  color: var(--ink-soft);
  font-weight: 600;
}

/* —— 上半部分两栏 —— */
.hero {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 36px;
  align-items: start;
  margin-bottom: 30px;
}

.hero-cover {
  overflow: hidden;
}

.hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 14px;
}

.hero-title {
  font-size: 34px;
  letter-spacing: 0.5px;
}

.hero-jp {
  margin-top: 4px;
  color: var(--ink-faint);
  font-size: 13px;
}

.hero-one {
  margin-top: 14px;
  color: var(--ink-soft);
  font-size: 15px;
  line-height: 1.8;
}

/* —— 信息表 —— */
.meta {
  margin: 22px 0 0;
  border-top: 1px dashed var(--line);
}

.meta-row {
  display: flex;
  gap: 16px;
  padding: 9px 2px;
  border-bottom: 1px dashed var(--line);
  font-size: 13px;
}

.meta-row dt {
  flex-shrink: 0;
  width: 76px;
  color: var(--ink-faint);
  font-weight: 700;
}

.meta-row dd {
  margin: 0;
  color: var(--ink);
  font-weight: 600;
}

/* —— 通用板块 —— */
.block {
  margin-bottom: 30px;
}

.block.card {
  padding: 24px 26px;
}

.block-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.block-title {
  position: relative;
  padding-left: 14px;
  font-size: 19px;
}

/* 标题左边那根渐变竖条 */
.block-title::before {
  content: '';
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 0;
  width: 4px;
  border-radius: 999px;
  background: var(--grad);
}

.block-hint {
  color: var(--ink-faint);
  font-size: 12px;
}

.block-text {
  color: var(--ink-soft);
  font-size: 14.5px;
  line-height: 2;
  text-align: justify;
}

/* —— 画廊网格 —— */
.gal {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 18px;
}

.gal-item {
  position: relative;
  padding: 0;
  overflow: hidden;
  text-align: left;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.gal-item:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.gal-cap {
  display: block;
  padding: 11px 14px;
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
}

/* 悬停时右上角冒出个放大图标 */
.gal-zoom {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: #fff;
  font-size: 13px;
  background: rgba(61, 43, 69, 0.45);
  backdrop-filter: blur(6px);
  opacity: 0;
  transform: scale(0.7);
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.gal-item:hover .gal-zoom {
  opacity: 1;
  transform: scale(1);
}

/* —— 上一部 / 下一部 —— */
.pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.pager-item {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 14px 18px;
  transition: transform 0.16s ease, border-color 0.16s ease;
}

.pager-item:not(.is-disabled):hover {
  transform: translateY(-3px);
  border-color: rgba(255, 95, 168, 0.35);
}

.pager-item.is-end {
  text-align: right;
  align-items: flex-end;
}

.pager-item.is-disabled {
  color: var(--ink-faint);
  box-shadow: none;
  opacity: 0.6;
  cursor: default;
}

.pager-dir {
  color: var(--ink-faint);
  font-size: 12px;
  font-weight: 700;
}

.pager-name {
  font-size: 14px;
  font-weight: 700;
}

/* —— 找不到作品 —— */
.notfound {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 70px 20px;
  text-align: center;
}

.notfound-face {
  color: var(--purple);
  font-size: 26px;
  font-weight: 700;
}

.notfound-title {
  margin-top: 6px;
  font-size: 20px;
}

.notfound-sub {
  margin-bottom: 14px;
  color: var(--ink-soft);
  font-size: 14px;
}

@media (max-width: 780px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .hero-cover {
    max-width: 230px;
  }

  .hero-title {
    font-size: 25px;
  }

  .gal {
    grid-template-columns: 1fr;
  }

  .pager {
    grid-template-columns: 1fr;
  }
}
</style>
