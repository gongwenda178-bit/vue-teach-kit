<script setup>
/* 详情页：/game/:id */
import { computed, ref } from 'vue'
import { games, findGame } from '../data/games.js'
import GameImage from '../components/GameImage.vue'
import Lightbox from '../components/Lightbox.vue'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

// 根据 URL 里的 id 找到对应的作品
const game = computed(() => findGame(props.id))

// 当前查看的图片，-1 表示关闭
const lightboxIndex = ref(-1)

// 上一部 / 下一部
const currentIndex = computed(() => games.findIndex((g) => g.id === props.id))
const prevGame = computed(() =>
  currentIndex.value > 0 ? games[currentIndex.value - 1] : null
)
const nextGame = computed(() =>
  currentIndex.value < games.length - 1 ? games[currentIndex.value + 1] : null
)
</script>

<template>
  <!-- 找不到作品 -->
  <div v-if="!game" class="page">
    <p>没有找到这部作品。</p>
    <p class="back-link"><RouterLink to="/">← 返回作品列表</RouterLink></p>
  </div>

  <div v-else class="page">
    <p class="back-link"><RouterLink to="/">← 返回作品列表</RouterLink></p>

    <!-- 封面 + 基本信息 -->
    <div class="detail-top">
      <div class="detail-cover">
        <GameImage :src="game.cover" :alt="game.title" height="280px" />
      </div>

      <div class="detail-info">
        <h1>{{ game.title }}</h1>
        <p class="jp">{{ game.titleJp }}</p>

        <p class="tags">
          <span v-for="tag in game.tags" :key="tag" class="tag">{{ tag }}</span>
        </p>

        <p class="one-line">{{ game.oneLine }}</p>

        <table class="info-table">
          <tr>
            <td>制作公司</td>
            <td>{{ game.company }}</td>
          </tr>
          <tr>
            <td>发售年份</td>
            <td>{{ game.year }}</td>
          </tr>
          <tr>
            <td>平台</td>
            <td>{{ game.platform }}</td>
          </tr>
          <tr>
            <td>画廊</td>
            <td>{{ game.gallery.length }} 张</td>
          </tr>
        </table>
      </div>
    </div>

    <!-- 作品简介 -->
    <div class="section">
      <h2>作品简介</h2>
      <p>{{ game.description }}</p>
    </div>

    <!-- 画廊 -->
    <div class="section">
      <h2>画廊</h2>
      <p class="gallery-tip">点击图片可以放大查看。</p>

      <div class="gallery">
        <div
          v-for="(item, index) in game.gallery"
          :key="item.src"
          class="gallery-item"
          @click="lightboxIndex = index"
        >
          <GameImage :src="item.src" :alt="item.caption" height="120px" />
          <p>{{ item.caption }}</p>
        </div>
      </div>
    </div>

    <!-- 上一部 / 下一部 -->
    <div class="pager">
      <RouterLink v-if="prevGame" :to="'/game/' + prevGame.id">
        ← 上一部：{{ prevGame.title }}
      </RouterLink>
      <span v-else>已经是第一部</span>

      <RouterLink v-if="nextGame" :to="'/game/' + nextGame.id">
        下一部：{{ nextGame.title }} →
      </RouterLink>
      <span v-else>已经是最后一部</span>
    </div>

    <Lightbox v-model="lightboxIndex" :items="game.gallery" />
  </div>
</template>

<style scoped>
.back-link {
  margin-bottom: 15px;
}

.detail-top {
  display: flex;
  gap: 20px;
  margin-bottom: 25px;
}

.detail-cover {
  width: 220px;
  flex-shrink: 0;
}

.detail-info {
  flex: 1;
}

.detail-info h1 {
  margin-bottom: 4px;
  font-size: 24px;
}

.jp {
  margin-bottom: 10px;
  color: #888888;
  font-size: 13px;
}

.tags {
  margin-bottom: 10px;
}

.one-line {
  margin-bottom: 15px;
  color: #555555;
}

.info-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.info-table td {
  padding: 5px;
  border-bottom: 1px solid #eeeeee;
}

.info-table td:first-child {
  width: 80px;
  color: #888888;
}

.section {
  margin-bottom: 25px;
}

.section h2 {
  margin-bottom: 10px;
  padding-bottom: 5px;
  border-bottom: 1px solid #cccccc;
  font-size: 18px;
}

.section p {
  color: #555555;
  line-height: 1.8;
}

.gallery-tip {
  margin-bottom: 10px;
  color: #888888;
  font-size: 12px;
}

.gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.gallery-item {
  width: 200px;
  border: 1px solid #cccccc;
  cursor: pointer;
}

.gallery-item:hover {
  border-color: #666666;
}

.gallery-item p {
  padding: 5px;
  color: #666666;
  font-size: 12px;
  text-align: center;
}

.pager {
  display: flex;
  justify-content: space-between;
  padding-top: 15px;
  border-top: 1px solid #cccccc;
  font-size: 13px;
}
</style>
