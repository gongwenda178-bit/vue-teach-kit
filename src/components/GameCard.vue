<script setup>
/* 列表页的一张作品卡片。整块可点击，跳到 /game/:id */
import GameImage from './GameImage.vue'
import TagChip from './TagChip.vue'

defineProps({
  game: { type: Object, required: true },
})
</script>

<template>
  <RouterLink :to="`/game/${game.id}`" class="gc card">
    <div class="gc-cover">
      <GameImage :src="game.cover" :alt="game.title" ratio="3 / 4" />
      <span class="gc-year">{{ game.year }}</span>
    </div>

    <div class="gc-body">
      <h3 class="gc-title">{{ game.title }}</h3>
      <p class="gc-jp">{{ game.titleJp }}</p>
      <p class="gc-one">{{ game.oneLine }}</p>

      <div class="gc-foot">
        <span class="gc-company">{{ game.company }}</span>
        <div class="gc-tags">
          <TagChip v-for="t in game.tags.slice(0, 2)" :key="t" :label="t" />
          <TagChip v-if="game.tags.length > 2" :label="`+${game.tags.length - 2}`" />
        </div>
      </div>
    </div>
  </RouterLink>
</template>

<style scoped>
.gc {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.gc:hover {
  transform: translateY(-6px);
  border-color: rgba(255, 95, 168, 0.32);
  box-shadow: var(--shadow-lg);
}

.gc-cover {
  position: relative;
}

/* 年份角标 */
.gc-year {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  background: rgba(61, 43, 69, 0.42);
  backdrop-filter: blur(6px);
}

.gc-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  padding: 16px 18px 18px;
}

.gc-title {
  font-size: 17px;
  letter-spacing: 0.2px;
}

.gc-jp {
  color: var(--ink-faint);
  font-size: 12px;
  line-height: 1.4;
}

.gc-one {
  margin-top: 2px;
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 1.6;
  /* 最多显示两行，多的裁掉 */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.gc-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px dashed var(--line);
}

.gc-company {
  color: var(--ink-faint);
  font-size: 12px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gc-tags {
  display: flex;
  flex-shrink: 0;
  gap: 5px;
}
</style>
