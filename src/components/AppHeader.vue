<template>
  <header class="app-header">
    <div class="header-inner">
      <RouterLink to="/" class="logo">
        <span class="logo-icon">🧊</span>
        <span class="logo-text">오늘 냉장고</span>
      </RouterLink>
      <nav class="nav">
        <RouterLink to="/" class="nav-link" :class="{ active: $route.path === '/' }">홈</RouterLink>
        <RouterLink
          to="/inventory"
          class="nav-link"
          :class="{ active: $route.path === '/inventory' }"
        >재료 목록</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  background: white;
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}

.logo-icon {
  font-size: 24px;
}

.logo-text {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-primary);
}

.nav {
  display: flex;
  gap: 4px;
}

.nav-link {
  padding: 8px 16px;
  border-radius: var(--radius-full);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-secondary);
  transition: all 0.15s;
}

.nav-link:hover {
  background: var(--bg-page);
  color: var(--color-text-primary);
}

.nav-link.active {
  background: var(--color-text-primary);
  color: white;
}

@media (max-width: 480px) {
  .logo-text {
    font-size: 16px;
  }

  .nav-link {
    padding: 7px 12px;
    font-size: 13px;
  }
}
</style>
