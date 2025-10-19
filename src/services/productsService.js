import { api } from './api'

export const productsService = {
  async getProducts() {
    try {
      const response = await api.get('/products')
      return response.data
    } catch (error) {
      console.error('Error fetching products from API, using fallback data:', error)
      // Fallback to mock data if API is not available
      return this.getMockProducts()
    }
  },

  async searchProducts(query) {
    try {
      const response = await api.get(`/products/search?q=${query}`)
      return response.data
    } catch (error) {
      console.error('Error searching products:', error)
      throw error
    }
  },

  getMockProducts() {
    return [
      {
        id: 1,
        name: 'iPhone 15 Pro',
        price: 99990,
        category: 'smartphone',
        image: 'https://via.placeholder.com/300x300/000000/ffffff?text=iPhone+15+Pro',
        featured: true,
        isNew: true,
        description: 'Новый iPhone с мощным процессором'
      },
      {
        id: 2,
        name: 'Samsung Galaxy S24',
        price: 79990,
        category: 'smartphone',
        image: 'https://via.placeholder.com/300x300/000000/ffffff?text=Galaxy+S24',
        featured: true,
        description: 'Флагманский смартфон от Samsung'
      },
      {
        id: 3,
        name: 'MacBook Air M2',
        price: 129990,
        category: 'laptop',
        image: 'https://via.placeholder.com/300x300/000000/ffffff?text=MacBook+Air',
        featured: true,
        isNew: true,
        description: 'Легкий и мощный ноутбук'
      },
      {
        id: 4,
        name: 'iPad Pro 12.9"',
        price: 89990,
        category: 'tablet',
        image: 'https://via.placeholder.com/300x300/000000/ffffff?text=iPad+Pro',
        featured: true,
        description: 'Профессиональный планшет'
      }
    ]
  }
}