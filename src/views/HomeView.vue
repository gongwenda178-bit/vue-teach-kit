<script setup>
/* -----------------------------------------------------------
   首页：作品列表 + 搜索 + 标签筛选
   ----------------------------------------------------------- */
import { computed, ref } from 'vue'
import { games, allTags } from '../data/games.js'
import GameCard from '../components/GameCard.vue'
import TagChip from '../components/TagChip.vue'

/* —— 筛选条件 —— */
const keyword = ref('') // 搜索框里的字
const activeTags = ref([]) // 选中的标签

/** 点一下标签：没选中就加上，选中了就去掉 */
function toggleTag(tag) {
  const i = activeTags.value.indexOf(tag)
  if (i === -1) activeTags.value.push(tag)
  else activeTags.value.splice(i, 1)
}

/**
 * 筛选结果。
 * computed 的好处：keyword / activeTags 一变，这里自动重算，不用手动更新列表。
 */
const filtered = computed(() => {
  const kw = keyword.value.trim().toLowerCase()

  return games.filter((g) => {
    // 条件一：标签。选中的标签里命中任意一个就算过（一个都没选则全过）
    const tagOk =
      activeTags.value.length === 0 || activeTags.value.some((t) => g.tags.includes(t))
    if (!tagOk) return false

    // 条件二：关键词。在标题、日文名、公司、年份、简介、标签里找
    if (!kw) return true
    const haystack = [g.title, g.titleJp, g.company, g.year, g.oneLine, ...g.tags]
      .join(' ')
      .toLowerCase()
    return haystack.includes(kw)
  })
})

const hasFilter = computed(() => keyword.value.trim() !== '' || activeTags.value.length > 0)

function resetFilter() {
  keyword.value = ''
  activeTags.value = []
}
</script>

<template>
  <div class="page wrap">
    <h1 class="page-title">
      <span class="grad-text">作品列表</span>
      <span class="count">{{ games.length }} 部</span>
    </h1>
    <p class="page-sub">收录视觉小说 / Galgame 作品的基本信息，点卡片看详情。</p>

    <!-- —— 搜索 + 标签筛选 —— -->
    <section class="filters card">
      <div class="search">
        <span class="search-icon">🔍</span>
        <input
          v-model="keyword"
          type="search"
          placeholder="搜索作品名、公司、年份或标签……"
          aria-label="搜索作品"
        />
        <button v-if="keyword" class="search-clear" type="button" @click="keyword = ''">✕</button>
      </div>

      <div class="tagrow">
        <span class="tagrow-label">标签</span>
        <TagChip
          v-for="tag in allTags"
          :key="tag"
          :label="tag"
          clickable
          :active="activeTags.includes(tag)"
          @click="toggleTag(tag)"
        />
      </div>
    </section>

    <!-- —— 结果条 —— -->
    <div class="resultbar">
      <span>
        共 <strong>{{ filtered.length }}</strong> 个结果
        <template v-if="hasFilter">（已筛选，全部作品 {{ games.length }} 部）</template>
      </span>
      <button v-if="hasFilter" class="btn btn-ghost" type="button" @click="resetFilter">
        清空筛选
      </button>
    </div>

    <!-- —— 卡片网格 —— -->
    <div v-if="filtered.length" class="grid">
      <GameCard v-for="g in filtered" :key="g.id" :game="g" />
    </div>

    <!-- —— 空状态 —— -->
    <div v-else class="empty card">
      <div class="empty-face">(´･ω･`)</div>
      <p class="empty-title">没有找到符合条件的作品</p>
      <p class="empty-sub">换个关键词，或者少选几个标签试试</p>
      <button class="btn btn-primary" type="button" @click="resetFilter">清空筛选条件</button>
    </div>
  </div>
</template>

<style scoped>
.count {
  color: var(--ink-faint);
  font-size: 14px;
  font-weight: 600;
}

/* —— 筛选面板 —— */
.filters {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 22px;
  padding: 18px 20px;
}

.search {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: #fbf9ff;
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}

.search:focus-within {
  border-color: rgba(255, 95, 168, 0.45);
  box-shadow: 0 0 0 4px rgba(255, 143, 199, 0.16);
}

.search-icon {
  font-size: 14px;
  opacity: 0.6;
}

.search input {
  flex: 1;
  min-width: 0;
  padding: 11px 0;
  color: var(--ink);
  background: none;
  border: none;
  outline: none;
}

.search input::placeholder {
  color: var(--ink-faint);
}

/* 去掉 Chrome 自带那个搜索框清除按钮，我们自己画一个 */
.search input::-webkit-search-cancel-button {
  display: none;
}

.search-clear {
  color: var(--ink-faint);
  font-size: 13px;
  transition: color 0.16s ease;
}

.search-clear:hover {
  color: var(--pink-deep);
}

.tagrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.tagrow-label {
  margin-right: 2px;
  color: var(--ink-faint);
  font-size: 12px;
  font-weight: 700;
}

/* —— 结果条 —— */
.resultbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
  color: var(--ink-soft);
  font-size: 13px;
}

.resultbar strong {
  color: var(--pink-deep);
  font-size: 15px;
}

/* —— 网格：自适应列数，最少 220px 一列 —— */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 22px;
}

/* —— 空状态 —— */
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 60px 20px;
  text-align: center;
}

.empty-face {
  color: var(--purple);
  font-size: 26px;
  font-weight: 700;
}

.empty-title {
  margin-top: 8px;
  font-size: 16px;
  font-weight: 700;
}

.empty-sub {
  margin-bottom: 14px;
  color: var(--ink-soft);
  font-size: 13px;
}

@media (max-width: 640px) {
  .grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 14px;
  }

  .filters {
    padding: 14px;
  }
}
</style>
