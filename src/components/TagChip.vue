<script setup>
/* 标签小胶囊。可点击（用于筛选），也可只做展示。 */
defineProps({
  label: { type: String, required: true },
  /** 已选中状态，点亮的样式 */
  active: { type: Boolean, default: false },
  /** 是否可点击。不可点时渲染成 <span>，避免出现一堆没用的按钮 */
  clickable: { type: Boolean, default: false },
})

defineEmits(['click'])
</script>

<template>
  <component
    :is="clickable ? 'button' : 'span'"
    class="chip"
    :class="{ 'is-active': active, 'is-static': !clickable }"
    :type="clickable ? 'button' : undefined"
    @click="clickable && $emit('click')"
  >
    {{ label }}
  </component>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.6;
  white-space: nowrap;
  color: var(--purple-deep);
  background: #f5f1ff;
  border: 1px solid transparent;
  transition: all 0.16s ease;
}

.chip.is-static {
  cursor: default;
}

.chip:not(.is-static):hover {
  color: var(--pink-deep);
  background: #ffeef7;
  transform: translateY(-1px);
}

.chip.is-active {
  color: #fff;
  background: var(--grad);
  box-shadow: 0 6px 16px rgba(255, 95, 168, 0.32);
}
</style>
