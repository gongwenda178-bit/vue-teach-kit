<script setup>
/* -----------------------------------------------------------
   画廊页：把所有作品的 CG 摊平到一起看，可按作品筛选
   ----------------------------------------------------------- */
import { computed, ref } from 'vue'
import { allGalleryItems, games } from '../data/games.js'
import GameImage from '../components/GameImage.vue'
import Lightbox from '../components/Lightbox.vue'

/** 'all' 表示不筛选 */
const pickedGame = ref('all')

const items = computed(() =>
  pickedGame.value === 'all'
    ? allGalleryItems
    : allGalleryItems.filter((i) => i.gameId === pickedGame.value)
)

const lightboxIndex = ref(-1)

/** 筛选变了就关掉灯箱，否则索引会对不上新列表 */
function pick(id) {
  pickedGame.value = id
  lightboxIndex.value = -1
}
</script>

<template>
  <div class="page wrap">
    <h1 class="page-title">
      <span class="grad-text">画廊</span>
      <span class="count">{{ items.length }} 张</span>
    </h1>
    <p class="page-sub">全部作品的 CG 汇总。点图片放大，支持 ← → 翻页、Esc 关闭。</p>

    <!-- —— 按作品筛选 —— -->
    <div class="picker">
      <button
        class="pick"
        :class="{ 'is-active': pickedGame === 'all' }"
        type="button"
        @click="pick('all')"
      >
        全部
        <span class="pick-num">{{ allGalleryItems.length }}</span>
      </button>

      <button
        v-for="g in games"
        :key="g.id"
        class="pick"
        :class="{ 'is-active': pickedGame === g.id }"
        type="button"
        @click="pick(g.id)"
      >
        {{ g.title }}
        <span class="pick-num">{{ g.gallery.length }}</span>
      </button>
    </div>

    <!-- —— 图片网格 —— -->
    <div class="gal">
      <button
        v-for="(item, i) in items"
        :key="item.src"
        class="gal-item card"
        type="button"
        @click="lightboxIndex = i"
      >
        <GameImage :src="item.src" :alt="item.caption" ratio="16 / 9" />
        <div class="gal-info">
          <span class="gal-cap">{{ item.caption }}</span>
          <RouterLink :to="`/game/${item.gameId}`" class="gal-game" @click.stop>
            {{ item.gameTitle }}
          </RouterLink>
        </div>
        <span class="gal-zoom">⤢</span>
      </button>
    </div>

    <Lightbox v-model="lightboxIndex" :items="items" />
  </div>
</template>

<style scoped>
.count {
  color: var(--ink-faint);
  font-size: 14px;
  font-weight: 600;
}

/* —— 筛选按钮一排 —— */
.picker {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
  padding-bottom: 22px;
  border-bottom: 1px dashed var(--line);
}

.pick {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--ink-soft);
  background: #fff;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.16s ease;
}

.pick:hover {
  color: var(--pink-deep);
  border-color: rgba(255, 95, 168, 0.4);
  transform: translateY(-1px);
}

.pick.is-active {
  color: #fff;
  border-color: transparent;
  background: var(--grad);
  box-shadow: 0 6px 16px rgba(255, 95, 168, 0.3);
}

.pick-num {
  padding: 0 6px;
  border-radius: 999px;
  background: rgba(167, 139, 250, 0.14);
  color: var(--purple-deep);
  font-size: 11px;
  font-weight: 700;
}

.pick.is-active .pick-num {
  background: rgba(255, 255, 255, 0.28);
  color: #fff;
}

/* —— 网格 —— */
.gal {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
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

.gal-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 11px 14px;
}

.gal-cap {
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gal-game {
  flex-shrink: 0;
  max-width: 45%;
  color: var(--purple-deep);
  font-size: 11.5px;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gal-game:hover {
  color: var(--pink-deep);
  text-decoration: underline;
}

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

@media (max-width: 640px) {
  .gal {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}
</style>
