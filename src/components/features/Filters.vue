<template>
  <div class="filters">
    <div class="filters-header">
      <h3 class="filters-title">Фильтры</h3>
      <button class="btn btn--text" @click="clearFilters" v-if="hasActiveFilters">
        Сбросить все
      </button>
    </div>
    
    <!-- Поиск -->
    <div class="filter-group">
      <label class="filter-label">Поиск</label>
      <div class="search-input">
        <i class="fas fa-search"></i>
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="Поиск товаров..."
          @input="onSearchChange"
        >
      </div>
    </div>
    
    <!-- Категории -->
    <div class="filter-group">
      <label class="filter-label">Категория</label>
      <div class="filter-options">
        <label 
          v-for="category in categories" 
          :key="category.value"
          class="filter-option"
        >
          <input 
            type="radio" 
            :value="category.value" 
            v-model="selectedCategory"
            @change="onCategoryChange"
          >
          <span class="checkmark"></span>
          <span class="option-label">{{ category.label }}</span>
        </label>
      </div>
    </div>
    
    <!-- Цена -->
    <div class="filter-group">
      <label class="filter-label">Цена</label>
      <div class="price-range">
        <div class="price-inputs">
          <input 
            type="number" 
            v-model="priceRange.min" 
            placeholder="0"
            @change="onPriceChange"
          >
          <span class="price-separator">—</span>
          <input 
            type="number" 
            v-model="priceRange.max" 
            placeholder="200000"
            @change="onPriceChange"
          >
        </div>
      </div>
    </div>
    
    <!-- Наличие -->
    <div class="filter-group">
      <label class="filter-label">Наличие</label>
      <div class="filter-options">
        <label class="filter-option">
          <input 
            type="checkbox" 
            v-model="inStockOnly"
            @change="onStockChange"
          >
          <span class="checkmark checkbox"></span>
          <span class="option-label">Только в наличии</span>
        </label>
      </div>
    </div>
    
    <!-- Сортировка -->
    <div class="filter-group">
      <label class="filter-label">Сортировка</label>
      <select v-model="selectedSort" @change="onSortChange" class="sort-select">
        <option value="name">По названию</option>
        <option value="price-asc">Сначала дешевые</option>
        <option value="price-desc">Сначала дорогие</option>
        <option value="rating">По рейтингу</option>
        <option value="newest">Сначала новинки</option>
      </select>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const emit = defineEmits(['filters-change'])

// Данные фильтров
const searchQuery = ref('')
const selectedCategory = ref('')
const priceRange = ref({ min: 0, max: 200000 })
const inStockOnly = ref(false)
const selectedSort = ref('name')

// Категории
const categories = [
  { value: '', label: 'Все товары' },
  { value: 'smartphone', label: 'Смартфоны' },
  { value: 'laptop', label: 'Ноутбуки' },
  { value: 'tablet', label: 'Планшеты' },
  { value: 'accessory', label: 'Аксессуары' }
]

// Проверка активных фильтров
const hasActiveFilters = computed(() => {
  return searchQuery.value || 
         selectedCategory.value || 
         priceRange.value.min > 0 || 
         priceRange.value.max < 200000 ||
         inStockOnly.value ||
         selectedSort.value !== 'name'
})

// Обработчики изменений
const onSearchChange = () => {
  emit('filters-change', {
    search: searchQuery.value,
    category: selectedCategory.value,
    priceRange: priceRange.value,
    inStock: inStockOnly.value,
    sort: selectedSort.value
  })
}

const onCategoryChange = () => {
  onSearchChange()
}

const onPriceChange = () => {
  onSearchChange()
}

const onStockChange = () => {
  onSearchChange()
}

const onSortChange = () => {
  onSearchChange()
}

// Сброс фильтров
const clearFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = ''
  priceRange.value = { min: 0, max: 200000 }
  inStockOnly.value = false
  selectedSort.value = 'name'
  onSearchChange()
}

// Отслеживание изменений
watch([searchQuery, selectedCategory, priceRange, inStockOnly, selectedSort], () => {
  onSearchChange()
}, { deep: true })
</script>

<style scoped>
.filters {
  background: var(--background);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
}

.filters-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-6);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--border);
}

.filters-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--primary);
  margin: 0;
}

.filter-group {
  margin-bottom: var(--space-6);
}

.filter-label {
  display: block;
  font-weight: 600;
  color: var(--primary);
  margin-bottom: var(--space-3);
  font-size: 14px;
}

.search-input {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input i {
  position: absolute;
  left: var(--space-3);
  color: var(--secondary);
}

.search-input input {
  width: 100%;
  padding: var(--space-3) var(--space-3) var(--space-3) var(--space-8);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  font-size: 14px;
}

.search-input input:focus {
  outline: none;
  border-color: var(--accent);
}

.filter-options {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.filter-option {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  cursor: pointer;
  padding: var(--space-2) 0;
}

.filter-option input {
  display: none;
}

.checkmark {
  width: 18px;
  height: 18px;
  border: 2px solid var(--border);
  border-radius: 50%;
  position: relative;
  flex-shrink: 0;
}

.checkmark.checkbox {
  border-radius: var(--radius-sm);
}

.filter-option input:checked + .checkmark {
  background: var(--primary);
  border-color: var(--primary);
}

.filter-option input:checked + .checkmark::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 5px;
  width: 4px;
  height: 8px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.option-label {
  font-size: 14px;
  color: var(--secondary);
}

.filter-option:hover .option-label {
  color: var(--primary);
}

.price-range {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.price-inputs {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.price-inputs input {
  flex: 1;
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  font-size: 14px;
  text-align: center;
}

.price-separator {
  color: var(--secondary);
  font-weight: 500;
}

.sort-select {
  width: 100%;
  padding: var(--space-3);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  font-size: 14px;
  background: var(--background);
  cursor: pointer;
}

.sort-select:focus {
  outline: none;
  border-color: var(--accent);
}

@media (max-width: 768px) {
  .filters {
    padding: var(--space-4);
  }
  
  .price-inputs {
    flex-direction: column;
  }
}
</style>