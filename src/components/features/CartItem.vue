<template>
  <div class="cart-item">
    <div class="cart-item-image">
      <img :src="item.image" :alt="item.name">
    </div>
    
    <div class="cart-item-content">
      <div class="cart-item-info">
        <h3 class="cart-item-name">{{ item.name }}</h3>
        <p class="cart-item-category">{{ getCategoryName(item.category) }}</p>
        
        <div class="cart-item-price">
          {{ formatPrice(item.price) }}
        </div>
      </div>
      
      <div class="cart-item-actions">
        <div class="quantity-controls">
          <button 
            class="btn btn--icon" 
            @click="decreaseQuantity"
            :disabled="quantity <= 1"
          >
            <i class="fas fa-minus"></i>
          </button>
          
          <span class="quantity">{{ quantity }}</span>
          
          <button class="btn btn--icon" @click="increaseQuantity">
            <i class="fas fa-plus"></i>
          </button>
        </div>
        
        <button class="btn btn--icon btn--danger" @click="removeItem">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
    
    <div class="cart-item-total">
      {{ formatPrice(item.price * quantity) }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/store/modules/cart'

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const cartStore = useCartStore()
const quantity = ref(1)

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
  return new Int