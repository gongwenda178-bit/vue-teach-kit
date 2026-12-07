<script setup>
/* -----------------------------------------------------------
   带"占位图兜底"的图片组件
   -----------------------------------------------------------
   用法和普通 <img> 差不多，但它多做了两件事：
     1. 图片加载失败时（比如你还没把真图放进去），
        不显示难看的碎图图标，而是自动画一块渐变占位图，
        上面写着这张图的说明文字。所以项目现在就能跑起来看效果。
     2. 按 alt 文字算出一个固定的色相，每张占位图颜色不同但每次刷新都一样。
   ----------------------------------------------------------- */
import { computed, ref, watch } from 'vue'

const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  /** 宽高比，例如 '3 / 4' 竖版封面、'16 / 9' 横版 CG */
  ratio: { type: String, default: '3 / 4' },
})

const failed = ref(false)

// src 变了就重新试一次，否则换了图还一直显示占位图
watch(
  () => props.src,
  () => {
    failed.value = false
  }
)

// 用说明文字算一个稳定的色相（0–359）
const hue = computed(() => {
  const s = props.alt || props.src
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360
  return h
})

const placeholderStyle = computed(() => ({
  background: `linear-gradient(140deg,
    hsl(${(hue.value + 315) % 360} 95% 90%) 0%,
    hsl(${(hue.value + 255) % 360} 85% 85%) 100%)`,
}))
</script>

<template>
  <div class="gi" :style="{ aspectRatio: ratio }">
    <img
      v-if="!failed"
      class="gi-img"
      :src="src"
      :alt="alt"
      loading="lazy"
      @error="failed = true"
    />
    <div v-else class="gi-ph" :style="placeholderStyle">
      <span class="gi-ph-flower">🌸</span>
      <span class="gi-ph-text">{{ alt || '占位图' }}</span>
    </div>
  </div>
</template>

<style scoped>
.gi {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: var(--grad-soft);
}

.gi-img,
.gi-ph {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.gi-img {
  object-fit: cover;
}

.gi-ph {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  text-align: center;
}

.gi-ph-flower {
  font-size: 26px;
  opacity: 0.75;
}

.gi-ph-text {
  max-width: 90%;
  color: rgba(61, 43, 69, 0.62);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  word-break: break-word;
}
</style>
