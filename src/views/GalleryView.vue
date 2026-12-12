<script setup>
/* 画廊页：把所有作品的图片放在一起看，可以按作品筛选 */
import { computed, ref } from 'vue'
import { games } from '../data/games.js'
import GameImage from '../components/GameImage.vue'
import Lightbox from '../components/Lightbox.vue'

// 'all' 表示显示全部
const pickedGame = ref('all')

// 根据选中的作品整理出要显示的图片
const items = computed(() => {
  const list = []
  for (const game of games) {
    if (pickedGame.value !== 'all' && pickedGame.value !== game.id) {
      continue
    }
    for (const image of game.gallery) {
      list.push({
        gameId: game.id,
        gameTitle: game.title,
        src: image.src,
        caption: image.caption,
      })
    }
  }
  return list
})

// 当前查看的图片，-1 表示关闭
const lightboxIndex = ref(-1)

// 切换作品时，顺便关掉大图
function pick(gameId) {
  pickedGame.value = gameId
  lightboxIndex.value = -1
}
</script>

<template>
  <div class="page">
    <h1>画廊</h1>
    <p class="intro">全部作品的图片汇总，点击图片可以放大查看。</p>

    <!-- 按作品筛选 -->
    <div class="picker">
      <button :class="{ active: pickedGame === 'all' }" @click="pick('all')">全部</button>
      <button
        v-for="game in games"
        :key="game.id"
        :class="{ active: pickedGame === game.id }"
        @click="pick(game.id)"
      >
        {{ game.title }}
      </button>
    </div>

    <p class="intro">共 {{ items.length }} 张图片</p>

    <!-- 图片列表 -->
    <div class="gallery">
      <div v-for="(item, index) in items" :key="item.src" class="gallery-item">
        <div @click="lightboxIndex = index">
          <GameImage :src="item.src" :alt="item.caption" height="130px" />
        </div>
        <p>
          {{ item.caption }} ·
          <RouterLink :to="'/game/' + item.gameId">{{ item.gameTitle }}</RouterLink>
        </p>
      </div>
    </div>

    <Lightbox v-model="lightboxIndex" :items="items" />
  </div>
</template>

<style scoped>
h1 {
  margin-bottom: 5px;
  font-size: 22px;
}

.intro {
  margin-bottom: 15px;
  color: #666666;
}

.picker {
  margin-bottom: 15px;
}

.picker button {
  margin: 0 4px 5px 0;
}

.picker button.active {
  color: #ffffff;
  background-color: #333333;
}

.picker button.active:hover {
  background-color: #333333;
}

.gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.gallery-item {
  width: 220px;
  border: 1px solid #cccccc;
}

.gallery-item:hover {
  border-color: #666666;
}

.gallery-item > div {
  cursor: pointer;
}

.gallery-item p {
  padding: 5px;
  color: #666666;
  font-size: 12px;
}
</style>
