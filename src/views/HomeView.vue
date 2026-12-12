<script setup>
/* 首页：作品列表 + 搜索 + 标签筛选 */
import { computed, ref } from 'vue'
import { games, allTags } from '../data/games.js'
import GameCard from '../components/GameCard.vue'

const keyword = ref('') // 搜索框里的内容
const activeTags = ref([]) // 选中的标签

// 点一下标签：没选中就加上，选中了就删掉
function toggleTag(tag) {
  if (activeTags.value.includes(tag)) {
    activeTags.value = activeTags.value.filter((t) => t !== tag)
  } else {
    activeTags.value.push(tag)
  }
}

// 根据搜索词和标签筛选作品
const filteredGames = computed(() => {
  return games.filter((game) => {
    // 标签条件：选中的标签命中任意一个就行
    if (activeTags.value.length > 0) {
      let hasTag = false
      for (const tag of activeTags.value) {
        if (game.tags.includes(tag)) {
          hasTag = true
        }
      }
      if (!hasTag) {
        return false
      }
    }

    // 关键词条件
    const kw = keyword.value.trim().toLowerCase()
    if (kw === '') {
      return true
    }
    const text = (
      game.title +
      game.titleJp +
      game.company +
      game.year +
      game.oneLine +
      game.tags.join(' ')
    ).toLowerCase()
    return text.includes(kw)
  })
})

// 清空筛选条件
function resetFilter() {
  keyword.value = ''
  activeTags.value = []
}
</script>

<template>
  <div class="page">
    <h1>作品列表</h1>
    <p class="intro">共 {{ games.length }} 部作品，点击卡片查看详情。</p>

    <!-- 搜索和标签筛选 -->
    <div class="filter-box">
      <input
        v-model="keyword"
        type="text"
        placeholder="输入作品名、公司、年份或标签进行搜索"
      />
      <div class="tag-list">
        <span>标签：</span>
        <button
          v-for="tag in allTags"
          :key="tag"
          :class="{ active: activeTags.includes(tag) }"
          @click="toggleTag(tag)"
        >
          {{ tag }}
        </button>
      </div>
    </div>

    <p class="result">
      共 {{ filteredGames.length }} 个结果
      <button v-if="keyword || activeTags.length > 0" @click="resetFilter">清空筛选</button>
    </p>

    <!-- 作品卡片列表 -->
    <div v-if="filteredGames.length > 0" class="game-list">
      <GameCard v-for="game in filteredGames" :key="game.id" :game="game" />
    </div>

    <!-- 没有结果 -->
    <p v-else class="empty">没有找到符合条件的作品，换个关键词试试。</p>
  </div>
</template>

<style scoped>
h1 {
  font-size: 22px;
  margin-bottom: 5px;
}

.intro {
  margin-bottom: 15px;
  color: #666666;
}

.filter-box {
  margin-bottom: 15px;
  padding: 10px;
  border: 1px solid #cccccc;
}

.filter-box input {
  width: 100%;
  margin-bottom: 10px;
}

.tag-list {
  line-height: 2;
}

.tag-list button {
  margin-right: 4px;
}

.tag-list button.active {
  color: #ffffff;
  background-color: #333333;
}

.tag-list button.active:hover {
  background-color: #333333;
}

.result {
  margin-bottom: 10px;
  color: #666666;
}

.result button {
  margin-left: 10px;
}

.game-list {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.empty {
  padding: 40px 0;
  color: #888888;
  text-align: center;
}
</style>
