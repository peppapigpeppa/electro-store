<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <router-link to="/" class="logo">ElectroStore</router-link>
        <nav class="nav">
          <router-link to="/" class="nav-item">
            <i class="fas fa-home nav-icon"></i>
            <span class="nav-text">Главная</span>
          </router-link>
          <router-link to="/catalog" class="nav-item">
            <i class="fas fa-th-large nav-icon"></i>
            <span class="nav-text">Каталог</span>
          </router-link>
          <router-link to="/favorites" class="nav-item">
            <i class="fas fa-heart nav-icon"></i>
            <span class="nav-text">Избранное</span>
            <span class="badge" v-if="favoritesCount > 0">{{ favoritesCount }}</span>
          </router-link>
          <router-link to="/cart" class="nav-item">
            <i class="fas fa-shopping-cart nav-icon"></i>
            <span class="nav-text">Корзина</span>
            <span class="badge" v-if="cartCount > 0">{{ cartCount }}</span>
          </router-link>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useCartStore } from '@/store/modules/cart'
import { useFavoritesStore } from '@/store/modules/favorites'
import { storeToRefs } from 'pinia'

const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()

const { itemCount: cartCount } = storeToRefs(cartStore)
const { favoritesCount } = storeToRefs(favoritesStore)
</script>

<style scoped>
.header {
  background: var(--background);
  border-bottom: 1px solid var(--border);
  padding: var(--space-4) 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 24px;
  font-weight: 700;
  color: var(--primary);
  text-decoration: none;
}

.nav {
  display: flex;
  gap: var(--space-8);
  align-items: center;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--secondary);
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  transition: color 0.2s;
  position: relative;
}

.nav-item:hover,
.nav-item.router-link-active {
  color: var(--primary);
}

.nav-icon {
  font-size: 20px;
}

.badge {
  background: var(--error);
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: -6px;
  right: -8px;
}

@media (max-width: 768px) {
  .nav-text {
    display: none;
  }
  
  .nav {
    gap: var(--space-4);
  }
}
</style>