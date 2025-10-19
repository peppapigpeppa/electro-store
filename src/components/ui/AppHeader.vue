<template>
  <header :class="headerClasses">
    <div class="container">
      <div class="header-content">
        <!-- Logo -->
        <router-link to="/" class="header-logo">
          <slot name="logo">
            <i class="fas fa-mobile-alt"></i>
            <span>ElectroStore</span>
          </slot>
        </router-link>
        
        <!-- Navigation -->
        <nav v-if="$slots.nav || showDefaultNav" class="header-nav">
          <slot name="nav">
            <router-link 
              v-for="item in defaultNavItems" 
              :key="item.to"
              :to="item.to"
              class="nav-item"
              :class="{ 'nav-item--active': $route.path === item.to }"
            >
              <i :class="item.icon"></i>
              <span>{{ item.label }}</span>
            </router-link>
          </slot>
        </nav>
        
        <!-- Actions -->
        <div class="header-actions">
          <slot name="actions">
            <!-- Search -->
            <div class="search-wrapper">
              <button class="btn btn--icon" @click="toggleSearch">
                <i class="fas fa-search"></i>
              </button>
              
              <div v-if="showSearch" class="search-dropdown">
                <input 
                  v-model="searchQuery"
                  type="text" 
                  placeholder="Поиск товаров..."
                  @input="onSearch"
                  ref="searchInput"
                >
              </div>
            </div>
            
            <!-- Favorites -->
            <router-link to="/favorites" class="btn btn--icon header-action">
              <i class="fas fa-heart"></i>
              <span v-if="favoritesCount > 0" class="badge">
                {{ favoritesCount }}
              </span>
            </router-link>
            
            <!-- Cart -->
            <router-link to="/cart" class="btn btn--icon header-action">
              <i class="fas fa-shopping-cart"></i>
              <span v-if="cartCount > 0" class="badge">
                {{ cartCount }}
              </span>
            </router-link>
            
            <!-- Mobile menu -->
            <button class="btn btn--icon mobile-menu-btn" @click="toggleMobileMenu">
              <i class="fas fa-bars"></i>
            </button>
          </slot>
        </div>
      </div>
      
      <!-- Mobile menu -->
      <div v-if="showMobileMenu" class="mobile-menu">
        <nav class="mobile-nav">
          <router-link 
            v-for="item in defaultNavItems" 
            :key="item.to"
            :to="item.to"
            class="mobile-nav-item"
            @click="showMobileMenu = false"
          >
            <i :class="item.icon"></i>
            <span>{{ item.label }}</span>
          </router-link>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useCartStore } from '@/store/modules/cart'
import { useFavoritesStore } from '@/store/modules/favorites'

const props = defineProps({
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'transparent', 'fixed'].includes(value)
  },
  showDefaultNav: {
    type: Boolean,
    default: true
  }
})

// Stores
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()

// Reactive data
const showSearch = ref(false)
const showMobileMenu = ref(false)
const searchQuery = ref('')
const searchInput = ref(null)

// Computed
const headerClasses = computed(() => [
  'header',
  `header--${props.variant}`,
  {
    'header--search-open': showSearch.value,
    'header--mobile-open': showMobileMenu.value
  }
])

const cartCount = computed(() => cartStore.itemCount)
const favoritesCount = computed(() => favoritesStore.favoritesCount)

const defaultNavItems = computed(() => [
  { to: '/', label: 'Главная', icon: 'fas fa-home' },
  { to: '/catalog', label: 'Каталог', icon: 'fas fa-th-large' },
  { to: '/favorites', label: 'Избранное', icon: 'fas fa-heart' },
  { to: '/cart', label: 'Корзина', icon: 'fas fa-shopping-cart' }
])

// Methods
const toggleSearch = () => {
  showSearch.value = !showSearch.value
  if (showSearch.value) {
    setTimeout(() => {
      searchInput.value?.focus()
    }, 100)
  }
}

const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
}

const onSearch = () => {
  // Emit search event or handle search
  console.log('Search:', searchQuery.value)
}

const closeSearch = () => {
  showSearch.value = false
  searchQuery.value = ''
}

// Close search when clicking outside
const handleClickOutside = (event) => {
  if (!event.target.closest('.search-wrapper')) {
    closeSearch()
  }
}

// Lifecycle
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.header {
  background: var(--background);
  border-bottom: 1px solid var(--border);
  position: relative;
  transition: all 0.3s ease;
}

.header--transparent {
  background: transparent;
  border-bottom-color: transparent;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.header--fixed {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-4);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-4) 0;
  position: relative;
}

/* Logo */
.header-logo {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-size: 20px;
  font-weight: 700;
  color: var(--primary);
  text-decoration: none;
  transition: color 0.2s;
}

.header-logo:hover {
  color: var(--accent);
}

.header-logo i {
  font-size: 24px;
}

/* Navigation */
.header-nav {
  display: flex;
  gap: var(--space-2);
  align-items: center;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  color: var(--secondary);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: all 0.2s;
  font-weight: 500;
  font-size: 14px;
}

.nav-item:hover {
  color: var(--primary);
  background: var(--surface);
}

.nav-item--active {
  color: var(--primary);
  background: var(--surface);
}

/* Actions */
.header-actions {
  display: flex;
  gap: var(--space-1);
  align-items: center;
}

.search-wrapper {
  position: relative;
}

.search-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: var(--space-2);
  background: var(--background);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  min-width: 300px;
  z-index: 1001;
}

.search-dropdown input {
  width: 100%;
  padding: var(--space-3);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  font-size: 14px;
}

.search-dropdown input:focus {
  outline: none;
  border-color: var(--accent);
}

.header-action {
  position: relative;
}

.badge {
  position: absolute;
  top: -4px;
  right: -4px;
  background: var(--error);
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.mobile-menu-btn {
  display: none;
}

/* Mobile menu */
.mobile-menu {
  display: none;
  padding-bottom: var(--space-4);
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.mobile-nav-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  color: var(--secondary);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: all 0.2s;
  font-weight: 500;
}

.mobile-nav-item:hover,
.mobile-nav-item.router-link-active {
  color: var(--primary);
  background: var(--surface);
}

/* Responsive */
@media (max-width: 768px) {
  .header-nav {
    display: none;
  }
  
  .mobile-menu-btn {
    display: flex;
  }
  
  .mobile-menu {
    display: block;
  }
  
  .search-dropdown {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    margin: 0;
    border-radius: 0;
    border: none;
    border-bottom: 1px solid var(--border);
    min-width: auto;
  }
  
  .header--transparent {
    position: relative;
    background: var(--background);
    border-bottom-color: var(--border);
  }
}

@media (max-width: 480px) {
  .header-logo span {
    display: none;
  }
  
  .header-actions {
    gap: 0;
  }
}
</style>