<template>
  <div class="catalog">
    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Все товары</h2>
        </div>

        <!-- Фильтры -->
        <div class="filters">
          <div class="filter-group">
            <div class="filter-title">Категории</div>
            <div class="filter-options">
              <button class="filter-btn" 
                      :class="{ active: filters.category === '' }"
                      @click="setCategory('')">Все</button>
              <button class="filter-btn" 
                      :class="{ active: filters.category === 'smartphone' }"
                      @click="setCategory('smartphone')">Смартфоны</button>
              <button class="filter-btn" 
                      :class="{ active: filters.category === 'laptop' }"
                      @click="setCategory('laptop')">Ноутбуки</button>
              <button class="filter-btn" 
                      :class="{ active: filters.category === 'tablet' }"
                      @click="setCategory('tablet')">Планшеты</button>
            </div>
          </div>
          
          <div class="filter-group">
            <div class="filter-title">Сортировка</div>
            <div class="filter-options">
              <button class="filter-btn" 
                      :class="{ active: filters.sortBy === 'name' }"
                      @click="setSortBy('name')">По названию</button>
              <button class="filter-btn" 
                      :class="{ active: filters.sortBy === 'price-asc' }"
                      @click="setSortBy('price-asc')">Сначала дешевые</button>
              <button class="filter-btn" 
                      :class="{ active: filters.sortBy === 'price-desc' }"
                      @click="setSortBy('price-desc')">Сначала дорогие</button>
            </div>
          </div>
        </div>

        <!-- Состояние загрузки -->
        <div v-if="loading" class="loading">
          <div class="spinner"></div>
          <p>Загружаем товары...</p>
        </div>

        <!-- Сообщение об ошибке -->
        <div v-else-if="error" class="error">
          {{ error }}
        </div>

        <!-- Сетка товаров -->
        <div v-else class="products-grid">
          <ProductCard 
            v-for="product in filteredProducts" 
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
import { useProductsStore } from '@/store/modules/products'
import ProductCard from '@/components/features/ProductCard.vue'

const productsStore = useProductsStore()
const { filteredProducts, loading, error, filters } = storeToRefs(productsStore)

const setCategory = (category) => {
  productsStore.setCategory(category)
}

const setSortBy = (sortBy) => {
  productsStore.setSortBy(sortBy)
}

// Загружаем продукты при монтировании компонента
import { onMounted } from 'vue'
onMounted(() => {
  productsStore.fetchProducts()
})
</script>

<style scoped>
.filters {
  display: flex;
  gap: var(--space-8);
  margin-bottom: var(--space-8);
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.filter-title {
  font-weight: 600;
  color: var(--primary);
  font-size: 14px;
}

.filter-options {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.filter-btn {
  padding: var(--space-2) var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--background);
  color: var(--secondary);
  cursor: pointer;
  transition: all 0.2s;
  font-size: 14px;
}

.filter-btn:hover,
.filter-btn.active {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-12);
  color: var(--secondary);
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--border);
  border-top: 3px solid var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error {
  background: var(--error);
  color: white;
  padding: var(--space-4);
  border-radius: var(--radius-md);
  text-align: center;
}

@media (max-width: 768px) {
  .filters {
    flex-direction: column;
    gap: var(--space-4);
  }
}
</style>