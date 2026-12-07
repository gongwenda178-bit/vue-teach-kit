<script setup>
/* 根组件：顶部导航 + 路由出口 + 页脚 */
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="hd">
    <div class="wrap hd-inner">
      <RouterLink to="/" class="hd-logo">
        <span class="hd-flower">🌸</span>
        <span class="hd-name">Galgame <em>图鉴</em></span>
      </RouterLink>

      <nav class="hd-nav">
        <RouterLink to="/">作品列表</RouterLink>
        <RouterLink to="/gallery">画廊</RouterLink>
      </nav>
    </div>
  </header>

  <main>
    <!-- 路由切换时做个淡入淡出 -->
    <RouterView v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>

  <footer class="ft">
    <div class="wrap">
      <p class="ft-line">Galgame 图鉴 · 视觉小说作品介绍</p>
      <p class="ft-note">
        本站为前端课程设计作品，仅用于学习与展示，作品名称、公司及简介版权归原权利人所有。
      </p>
    </div>
  </footer>
</template>

<style scoped>
/* —— 顶栏 —— */
.hd {
  position: sticky;
  top: 0;
  z-index: 100;
  height: var(--header-h);
  background: rgba(255, 255, 255, 0.78);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(14px);
}

.hd-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.hd-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: 0.3px;
}

.hd-flower {
  font-size: 20px;
  transition: transform 0.3s ease;
}

.hd-logo:hover .hd-flower {
  transform: rotate(20deg) scale(1.15);
}

.hd-name em {
  font-style: normal;
  background: var(--grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* —— 导航 —— */
.hd-nav {
  display: flex;
  gap: 6px;
}

.hd-nav a {
  position: relative;
  padding: 7px 16px;
  border-radius: 999px;
  color: var(--ink-soft);
  font-size: 14px;
  font-weight: 600;
  transition: color 0.16s ease, background 0.16s ease;
}

.hd-nav a:hover {
  color: var(--pink-deep);
  background: #fff0f8;
}

/* vue-router 会自动给当前路由的链接加上这个类 */
.hd-nav a.router-link-exact-active {
  color: #fff;
  background: var(--grad);
  box-shadow: 0 6px 16px rgba(255, 95, 168, 0.3);
}

/* —— 页脚 —— */
.ft {
  padding: 30px 0 40px;
  border-top: 1px solid var(--line);
  text-align: center;
}

.ft-line {
  color: var(--ink-soft);
  font-size: 13px;
  font-weight: 600;
}

.ft-note {
  margin-top: 6px;
  color: var(--ink-faint);
  font-size: 12px;
}

@media (max-width: 640px) {
  .hd-name {
    font-size: 16px;
  }

  .hd-nav a {
    padding: 6px 12px;
    font-size: 13px;
  }
}
</style>
