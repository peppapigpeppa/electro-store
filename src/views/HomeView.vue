<template>
  <div class="home">
    <section class="banner">
      <div class="container">
        <h1 class="banner-title">Новые поступления</h1>
        <p class="banner-subtitle">Откройте для себя последние технологические новинки этого сезона</p>
        <router-link to="/catalog" class="btn btn--primary">
          Смотреть коллекцию
        </router-link>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Популярные товары</h2>
          <router-link to="/catalog" class="view-all">Смотреть все</router-link>
        </div>
        
        <div class="products-grid">
          <ProductCard 
            v-for="product in featuredProducts" 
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
const { featuredProducts } = storeToRefs(productsStore)

// Загружаем продукты при монтировании компонента
import { onMounted } from 'vue'
onMounted(() => {
  productsStore.fetchProducts()
})
</script>

<style scoped>
.banner {
  background: var(--surface);
  padding: var(--space-12) 0;
  text-align: center;
}

.banner-title {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: var(--space-4);
  line-height: 1.1;
}

.banner-subtitle {
  font-size: 20px;
  color: var(--secondary);
  margin-bottom: var(--space-8);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.section {
  padding: var(--space-12) 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-8);
}

.section-title {
  font-size: 32px;
  font-weight: 700;
}

.view-all {
  color: var(--accent);
  text-decoration: none;
  font-weight: 500;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-6);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  border: none;
  border-radius: var(--radius-md);
  font-size: 16px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s;
}

.btn--primary {
  background: var(--primary);
  color: white;
}

.btn--primary:hover {
  background: #333333;
}

@media (max-width: 768px) {
  .banner-title {
    font-size: 36px;
  }
  
  .banner-subtitle {
    font-size: 18px;
  }
  
  .section-header {
    flex-direction: column;
    gap: var(--space-4);
    align-items: flex-start;
  }
}
</style>