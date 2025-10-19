<template>
  <div id="app">
    <AppHeader />
    <main class="main">
      <router-view />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import AppHeader from '@/components/layout/Header.vue'
import AppFooter from '@/components/layout/Footer.vue'
</script>

<style>
/* Global styles from our previous design */
:root {
  --primary: #000000;
  --secondary: #666666;
  --accent: #007AFF;
  --background: #FFFFFF;
  --surface: #F5F5F5;
  --border: #E5E5E5;
  --success: #34C759;
  --error: #FF3B30;
  
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, sans-serif;
  color: var(--primary);
  background: var(--background);
  line-height: 1.4;
  font-weight: 400;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-4);
}

.main {
  min-height: calc(100vh - 140px);
}
</style>