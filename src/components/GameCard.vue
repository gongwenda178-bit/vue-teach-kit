<script setup>
/* 作品卡片，点击后进入详情页 */
import GameImage from './GameImage.vue'

defineProps({
  game: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <RouterLink :to="'/game/' + game.id" class="game-card">
    <GameImage :src="game.cover" :alt="game.title" />

    <div class="game-info">
      <h3>{{ game.title }}</h3>
      <p class="game-jp">{{ game.titleJp }}</p>
      <p class="game-line">{{ game.oneLine }}</p>
      <p class="game-meta">{{ game.company }} · {{ game.year }}</p>
      <p class="game-tags">
        <span v-for="tag in game.tags" :key="tag" class="tag">{{ tag }}</span>
      </p>
    </div>
  </RouterLink>
</template>

<style scoped>
.game-card {
  display: block;
  width: 220px;
  border: 1px solid #cccccc;
  color: #333333;
}

.game-card:hover {
  border-color: #666666;
  text-decoration: none;
}

.game-info {
  padding: 10px;
}

.game-info h3 {
  margin-bottom: 3px;
  font-size: 15px;
}

.game-jp {
  margin-bottom: 6px;
  color: #888888;
  font-size: 12px;
}

.game-line {
  height: 42px;
  overflow: hidden;
  color: #555555;
  font-size: 13px;
}

.game-meta {
  margin-top: 8px;
  color: #888888;
  font-size: 12px;
}

.game-tags {
  margin-top: 4px;
}
</style>
