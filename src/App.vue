<template>
  <div id="app">
    <AppHeader />
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import AppHeader from './components/AppHeader.vue'
</script>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --color-fresh: #22c55e;
  --color-fresh-bg: #f0fdf4;
  --color-soon: #f97316;
  --color-soon-bg: #fff7ed;
  --color-urgent: #ef4444;
  --color-urgent-bg: #fef2f2;
  --color-expired: #9ca3af;
  --color-expired-bg: #f3f4f6;
  --color-consumed: #9ca3af;
  --color-consumed-bg: #f9fafb;

  --bg-page: #fff8f2;
  --bg-card: #ffffff;
  --color-text-primary: #1c1917;
  --color-text-secondary: #57534e;
  --color-text-muted: #a8a29e;
  --color-border: #e7e5e4;
  --color-accent: #22c55e;

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 20px;
  --radius-full: 9999px;

  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.04);

  --font-sans: -apple-system, BlinkMacSystemFont, 'Pretendard', 'Segoe UI', sans-serif;
}

html,
body {
  font-family: var(--font-sans);
  background-color: var(--bg-page);
  color: var(--color-text-primary);
  -webkit-font-smoothing: antialiased;
  min-height: 100vh;
}

#app {
  min-height: 100vh;
}

.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px 96px;
}

@media (min-width: 768px) {
  .main-content {
    padding: 32px 24px 80px;
  }
}

button {
  font-family: var(--font-sans);
  cursor: pointer;
}

input,
select,
textarea {
  font-family: var(--font-sans);
}
</style>
