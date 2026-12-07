<script setup>
/* -----------------------------------------------------------
   图片灯箱（点击图片全屏放大看）
   -----------------------------------------------------------
   父组件这样用：
     const idx = ref(-1)          // -1 = 关闭
     <Lightbox v-model="idx" :items="[{src, caption}, ...]" />
     idx.value = 0                // 打开第 0 张
   ----------------------------------------------------------- */
import { computed, onUnmounted, watch } from 'vue'
import GameImage from './GameImage.vue'

const props = defineProps({
  /** 当前索引，-1 表示关闭 */
  modelValue: { type: Number, default: -1 },
  items: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:modelValue'])

const isOpen = computed(() => props.modelValue >= 0 && props.modelValue < props.items.length)
const current = computed(() => (isOpen.value ? props.items[props.modelValue] : null))

function close() {
  emit('update:modelValue', -1)
}

/** 前后翻页，循环 */
function step(delta) {
  if (!props.items.length) return
  const next = (props.modelValue + delta + props.items.length) % props.items.length
  emit('update:modelValue', next)
}

function onKeydown(e) {
  if (!isOpen.value) return
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowLeft') step(-1)
  else if (e.key === 'ArrowRight') step(1)
}

// 打开时挂键盘监听 + 锁住页面滚动；关闭时全部还原
watch(isOpen, (open) => {
  if (open) {
    window.addEventListener('keydown', onKeydown)
    document.body.style.overflow = 'hidden'
  } else {
    window.removeEventListener('keydown', onKeydown)
    document.body.style.overflow = ''
  }
})

// 组件被卸载时也清理掉，避免留下副作用
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="lb">
      <div v-if="isOpen" class="lb" @click.self="close">
        <button class="lb-close" type="button" aria-label="关闭" @click="close">✕</button>

        <button class="lb-nav lb-prev" type="button" aria-label="上一张" @click.stop="step(-1)">
          ‹
        </button>

        <figure class="lb-figure" @click.stop>
          <div class="lb-imgbox">
            <GameImage
              :key="current.src"
              :src="current.src"
              :alt="current.caption || '图片'"
              ratio="16 / 9"
            />
          </div>
          <figcaption class="lb-cap">
            <span class="lb-cap-text">{{ current.caption }}</span>
            <span class="lb-cap-count">{{ modelValue + 1 }} / {{ items.length }}</span>
          </figcaption>
        </figure>

        <button class="lb-nav lb-next" type="button" aria-label="下一张" @click.stop="step(1)">
          ›
        </button>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.lb {
  position: fixed;
  inset: 0;
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 32px;
  background: rgba(45, 30, 55, 0.86);
  backdrop-filter: blur(14px);
}

.lb-figure {
  width: min(1000px, 100%);
  margin: 0;
}

.lb-imgbox {
  overflow: hidden;
  background: #fff;
  border-radius: var(--radius);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.45);
}

.lb-cap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 14px;
  padding: 0 4px;
  color: #fff;
}

.lb-cap-text {
  font-size: 15px;
  font-weight: 600;
}

.lb-cap-count {
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

/* —— 左右翻页按钮 —— */
.lb-nav {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  color: #fff;
  font-size: 30px;
  line-height: 1;
  background: rgba(255, 255, 255, 0.14);
  transition: background 0.16s ease, transform 0.16s ease;
}

.lb-nav:hover {
  background: rgba(255, 255, 255, 0.28);
  transform: scale(1.08);
}

.lb-close {
  position: absolute;
  top: 22px;
  right: 26px;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  color: #fff;
  font-size: 18px;
  background: rgba(255, 255, 255, 0.14);
  transition: background 0.16s ease;
}

.lb-close:hover {
  background: rgba(255, 255, 255, 0.28);
}

/* —— 进出场动画 —— */
.lb-enter-active,
.lb-leave-active {
  transition: opacity 0.2s ease;
}

.lb-enter-from,
.lb-leave-to {
  opacity: 0;
}

@media (max-width: 720px) {
  .lb {
    flex-direction: column;
    gap: 8px;
    padding: 16px;
  }

  .lb-nav {
    width: 40px;
    height: 40px;
    font-size: 24px;
  }

  /* 手机上两根按钮并排放到图下面 */
  .lb-prev {
    order: 2;
  }

  .lb-next {
    order: 3;
  }
}
</style>
