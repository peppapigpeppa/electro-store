<template>
  <div class="cart">
    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Корзина</h2>
        </div>

        <div v-if="cart.length === 0" class="empty-state">
          <i class="fas fa-shopping-cart empty-state-icon"></i>
          <p>Корзина пуста</p>
          <router-link to="/catalog" class="btn btn--primary">
            Перейти в каталог
          </router-link>
        </div>

        <div v-else>
          <div class="cart-items">
            <div v-for="item in cart" :key="item.id" class="cart-item">
              <img :src="item.image" :alt="item.name" class="cart-item-image">
              <div class="cart-item-details">
                <h3 class="cart-item-name">{{ item.name }}</h3>
                <p class="product-category">{{ getCategoryName(item.category) }}</p>
                <p class="cart-item-price">{{ formatPrice(item.price) }}</p>
              </div>
              <button class="btn btn--icon" @click="removeFromCart(item.id)">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>

          <div class="cart-summary">
            <div class="cart-total">
              Итого: {{ formatPrice(totalPrice) }}
            </div>
            <button class="btn btn--primary" style="width: 100%; margin-top: var(--space-4);">
              Оформить заказ
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/store/modules/cart'

const cartStore = useCartStore()
const { items: cart, totalPrice } = storeToRefs(cartStore)
const { removeFromCart } = cartStore

const getCategoryName = (category) => {
  const categories = {
    'smartphone': 'Смартфон',
    'laptop': 'Ноутбук',
    'tablet': 'Планшет'
  }
  return categories[category] || category
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB'
  }).format(price)
}
</script>

<style scoped>
.cart-item {
  display: flex;
  gap: var(--space-6);
  padding: var(--space-6);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-4);
  align-items: center;
}

.cart-item-image {
  width: 80px;
  height: 80px;
  object-fit: contain;
  border-radius: var(--radius-md);
}

.cart-item-details {
  flex: 1;
}

.cart-item-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: var(--space-1);
}

.product-category {
  font-size: 14px;
  color: var(--secondary);
  margin-bottom: var(--space-2);
}

.cart-item-price {
  font-size: 18px;
  font-weight: 700;
  color: var(--primary);
}

.cart-summary {
  background: var(--surface);
  padding: var(--space-8);
  border-radius: var(--radius-lg);
  margin-top: var(--space-8);
}

.cart-total {
  font-size: 24px;
  font-weight: 700;
  text-align: right;
  color: var(--primary);
}

@media (max-width: 768px) {
  .cart-item {
    flex-direction: column;
    text-align: center;
    gap: var(--space-4);
  }
}
</style>