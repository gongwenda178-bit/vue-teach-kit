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
  font-size: 15px;
}
</style>
