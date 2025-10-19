<template>
  <div class="favorites">
    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Избранное</h2>
        </div>

        <div v-if="favorites.length === 0" class="empty-state">
          <i class="fas fa-heart empty-state-icon"></i>
          <p>В избранном пока ничего нет</p>
          <router-link to="/catalog" class="btn btn--primary">
            Перейти в каталог
          </router-link>
        </div>

        <div v-else class="products-grid">
          <ProductCard 
            v-for="product in favorites" 
            :key="product.id" 
            :product="product" 
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useFavoritesStore } from '@/store/modules/favorites'
import ProductCard from '@/components/features/ProductCard.vue'

const favoritesStore = useFavoritesStore()
const { items: favorites } = storeToRefs(favoritesStore)
</script>

<style scoped>
.empty-state {
  text-align: center;
  padding: var(--space-12);
  color: var(--secondary);
}

.empty-state-icon {
  font-size: 48px;
  margin-bottom: var(--space-4);
  opacity: 0.5;
}
</style>