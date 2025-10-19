<template>
  <div class="product-card">
    <span class="product-badge" v-if="product.isNew">Новинка</span>
    <span class="product-badge product-badge--discount" v-else-if="product.discount">
      -{{ product.discount }}%
    </span>
    
    <img :src="product.image" :alt="product.name" class="product-image">
    
    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-category">{{ getCategoryName(product.category) }}</p>
      <p class="product-description" v-if="product.description">
        {{ product.description }}
      </p>
      
      <div class="product-rating" v-if="product.rating">
        <span class="rating-stars">★★★★★</span>
        <span class="rating-value">{{ product.rating }}</span>
      </div>
      
      <p class="product-price">{{ formatPrice(product.price) }}</p>
    </div>
    
    <div class="product-actions">
      <button 
        class="btn btn--primary" 
        @click="addToCart(product)"
        :disabled="!product.inStock"
      >
        <i class="fas fa-shopping-cart"></i>
        {{ product.inStock ? 'В корзину' : 'Нет в наличии' }}
      </button>
      
      <button 
        class="btn btn--icon" 
        @click="toggleFavorite(product)"
        :class="{ 'btn--favorite': isFavorite(product.id) }"
      >
        <i class="fas fa-heart"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/store/modules/cart'
import { useFavoritesStore } from '@/store/modules/favorites'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()

const { isFavorite } = favoritesStore

const getCategoryName = (category) => {
  const categories = {
    'smartphone': 'Смартфон',
    'laptop': 'Ноутбук',
    'tablet': 'Планшет',
    'accessory': 'Аксессуар'
  }
  return categories[category] || category
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB'
  }).format(price)
}

const addToCart = (product) => {
  if (product.inStock) {
    cartStore.addToCart(product)
  }
}

const toggleFavorite = (product) => {
  favoritesStore.toggleFavorite(product)
}
</script>

<style scoped>
.product-card {
  background: var(--background);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  transition: all 0.3s ease;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  border-color: var(--accent);
}

.product-badge {
  position: absolute;
  top: var(--space-4);
  left: var(--space-4);
  background: var(--success);
  color: white;
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-sm);
  font-size: 12px;
  font-weight: 600;
  z-index: 2;
}

.product-badge--discount {
  background: var(--error);
}

.product-image {
  width: 100%;
  height: 200px;
  object-fit: contain;
  margin-bottom: var(--space-4);
  border-radius: var(--radius-md);
}

.product-info {
  flex: 1;
  margin-bottom: var(--space-4);
}

.product-name {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: var(--space-2);
  color: var(--primary);
  line-height: 1.3;
}

.product-category {
  font-size: 14px;
  color: var(--secondary);
  margin-bottom: var(--space-2);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.product-description {
  font-size: 14px;
  color: var(--secondary);
  margin-bottom: var(--space-3);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.rating-stars {
  color: #FFD700;
  font-size: 14px;
}

.rating-value {
  font-size: 14px;
  color: var(--secondary);
  font-weight: 500;
}

.product-price {
  font-size: 20px;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 0;
}

.product-actions {
  display: flex;
  gap: var(--space-2);
  margin-top: auto;
}

.btn--favorite {
  color: var(--error) !important;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn:disabled:hover {
  background: var(--primary);
  transform: none;
}

@media (max-width: 768px) {
  .product-card {
    padding: var(--space-4);
  }
  
  .product-image {
    height: 160px;
  }
  
  .product-actions {
    flex-direction: column;
  }
}
</style>