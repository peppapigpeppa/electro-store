<template>
  <div class="product-list">
    <!-- Состояние загрузки -->
    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
      <p>Загружаем товары...</p>
    </div>
    
    <!-- Сообщение об ошибке -->
    <div v-else-if="error" class="error-state">
      <i class="fas fa-exclamation-triangle"></i>
      <p>{{ error }}</p>
      <button class="btn btn--primary" @click="$emit('retry')">
        Попробовать снова
      </button>
    </div>
    
    <!-- Пустой результат -->
    <div v-else-if="products.length === 0" class="empty-state">
      <i class="fas fa-search"></i>
      <p>Товары не найдены</p>
      <p class="empty-state-subtitle">Попробуйте изменить параметры поиска или фильтры</p>
    </div>
    
    <!-- Сетка товаров -->
    <div v-else class="products-grid">
      <ProductCard 
        v-for="product in products" 
        :key="product.id" 
        :product="product" 
      />
    </div>
    
    <!-- Пагинация -->
    <div v-if="showPagination && products.length > 0" class="pagination">
      <button 
        class="btn btn--secondary" 
        :disabled="currentPage === 1"
        @click="$emit('page-change', currentPage - 1)"
      >
        <i class="fas fa-chevron-left"></i>
        Назад
      </button>
      
      <span class="pagination-info">
        Страница {{ currentPage }} из {{ totalPages }}
      </span>
      
      <button 
        class="btn btn--secondary" 
        :disabled="currentPage === totalPages"
        @click="$emit('page-change', currentPage + 1)"
      >
        Вперед
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  products: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: ''
  },
  showPagination: {
    type: Boolean,
    default: false
  },
  currentPage: {
    type: Number,
    default: 1
  },
  totalPages: {
    type: Number,
    default: 1
  }
})

defineEmits(['retry', 'page-change'])
</script>

<style scoped>
.product-list {
  width: 100%;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-6);
  margin-bottom: var(--space-8);
}

.loading-state,
.error-state,
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-12);
  text-align: center;
  color: var(--secondary);
}

.loading-state {
  color: var(--primary);
}

.error-state {
  color: var(--error);
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--border);
  border-top: 3px solid var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: var(--space-4);
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error-state i,
.empty-state i {
  font-size: 48px;
  margin-bottom: var(--space-4);
  opacity: 0.5;
}

.empty-state-subtitle {
  font-size: 14px;
  margin-top: var(--space-2);
  opacity: 0.7;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--space-6);
  margin-top: var(--space-8);
  padding: var(--space-4) 0;
  border-top: 1px solid var(--border);
}

.pagination-info {
  color: var(--secondary);
  font-weight: 500;
}

@media (max-width: 768px) {
  .products-grid {
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }
  
  .pagination {
    flex-direction: column;
    gap: var(--space-4);
  }
}
</style>