<script setup>
/* 根组件：顶部导航 + 页面内容 + 页脚 */
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="header">
    <div class="container header-inner">
      <RouterLink to="/" class="logo">Galgame 图鉴</RouterLink>
      <div class="nav">
        <RouterLink to="/">作品列表</RouterLink>
        <RouterLink to="/gallery">画廊</RouterLink>
      </div>
    </div>
  </div>

  <div class="container">
    <RouterView />
  </div>

  <div class="footer">
    <p>Galgame 图鉴 · 视觉小说作品介绍</p>
    <p>本站为前端课程设计作品，仅用于学习与展示。</p>
  </div>
</template>

<style scoped>
.header {
  border-bottom: 1px solid #cccccc;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 50px;
}

.logo {
  font-size: 18px;
  font-weight: bold;
}

.logo:hover {
  text-decoration: none;
}

.nav a {
  margin-left: 20px;
}

.nav a.router-link-active {
  font-weight: bold;
}

.footer {
  margin-top: 20px;
  padding: 20px 0;
  border-top: 1px solid #cccccc;
  color: #888888;
  font-size: 12px;
  text-align: center;
}
</style>
