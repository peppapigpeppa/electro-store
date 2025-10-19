import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    items: []
  }),

  getters: {
    favoritesCount: (state) => state.items.length,
    isFavorite: (state) => (productId) => state.items.some(item => item.id === productId)
  },

  actions: {
    toggleFavorite(product) {
      const index = this.items.findIndex(item => item.id === product.id)
      if (index > -1) {
        this.items.splice(index, 1)
      } else {
        this.items.push({ ...product })
      }
    }
  }
})