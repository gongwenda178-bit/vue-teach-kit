<script setup>
/* 图片组件：图片加载失败时，显示一个灰色占位块 */
import { ref } from 'vue'

defineProps({
  src: {
    type: String,
    required: true,
  },
  alt: {
    type: String,
    default: '',
  },
  height: {
    type: String,
    default: '160px',
  },
})

const failed = ref(false)
</script>

<template>
  <div class="game-image" :style="{ height: height }">
    <img v-if="!failed" :src="src" :alt="alt" @error="failed = true" />
    <div v-else class="placeholder">{{ alt }}</div>
  </div>
</template>

<style scoped>
.game-image {
  width: 100%;
  overflow: hidden;
  background-color: #eeeeee;
}

.game-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 10px;
  color: #999999;
  font-size: 13px;
  text-align: center;
}
</style>
