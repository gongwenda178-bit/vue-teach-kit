<script setup>
/* 查看大图：点图片后弹出一个遮罩层，可以上一张 / 下一张 */
import GameImage from './GameImage.vue'

const props = defineProps({
  // 当前看第几张，-1 表示关闭
  modelValue: {
    type: Number,
    default: -1,
  },
  items: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['update:modelValue'])

function close() {
  emit('update:modelValue', -1)
}

function prev() {
  if (props.modelValue > 0) {
    emit('update:modelValue', props.modelValue - 1)
  }
}

function next() {
  if (props.modelValue < props.items.length - 1) {
    emit('update:modelValue', props.modelValue + 1)
  }
}
</script>

<template>
  <div v-if="modelValue >= 0 && items[modelValue]" class="lightbox">
    <div class="lightbox-box">
      <p class="lightbox-title">
        {{ items[modelValue].caption }}（{{ modelValue + 1 }} / {{ items.length }}）
      </p>

      <GameImage
        :key="items[modelValue].src"
        :src="items[modelValue].src"
        :alt="items[modelValue].caption"
        height="360px"
      />

      <div class="lightbox-buttons">
        <button :disabled="modelValue === 0" @click="prev">上一张</button>
        <button @click="close">关闭</button>
        <button :disabled="modelValue === items.length - 1" @click="next">下一张</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lightbox {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background-color: rgba(0, 0, 0, 0.7);
}

.lightbox-box {
  width: 640px;
  max-width: 100%;
  padding: 15px;
  background-color: #ffffff;
}

.lightbox-title {
  margin-bottom: 10px;
  color: #333333;
}

.lightbox-buttons {
  margin-top: 10px;
  text-align: center;
}

.lightbox-buttons button {
  margin: 0 5px;
}
</style>
