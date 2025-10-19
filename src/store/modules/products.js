import { defineStore } from 'pinia'
import { productsService } from '@/services/productsService'

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [],
    loading: false,
    error: null,
    filters: {
      category: '',
      sortBy: 'name'
    }
  }),

  getters: {
    featuredProducts: (state) => state.products.filter(p => p.featured).slice(0, 4),
    
    filteredProducts: (state) => {
      let filtered = [...state.products]
      
      if (state.filters.category) {
        filtered = filtered.filter(product => product.category === state.filters.category)
      }
      
      switch (state.filters.sortBy) {
        case 'price-asc':
          return filtered.sort((a, b) => a.price - b.price)
        case 'price-desc':
          return filtered.sort((a, b) => b.price - a.price)
        case 'name':
        default:
          return filtered.sort((a, b) => a.name.localeCompare(b.name))
      }
    }
  },

  actions: {
    async fetchProducts() {
      this.loading = true
      this.error = null
      
      try {
        this.products = await productsService.getProducts()
      } catch (error) {
        this.error = error.message
        console.error('Error fetching products:', error)
      } finally {
        this.loading = false
      }
    },

    setCategory(category) {
      this.filters.category = category
    },

    setSortBy(sortBy) {
      this.filters.sortBy = sortBy
    }
  }
})