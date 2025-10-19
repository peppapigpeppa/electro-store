<template>
  <button 
    :class="buttonClasses" 
    :disabled="disabled"
    @click="$emit('click', $event)"
    v-bind="$attrs"
  >
    <i v-if="icon && !loading" :class="icon"></i>
    
    <div v-if="loading" class="button-spinner">
      <i class="fas fa-spinner"></i>
    </div>
    
    <span v-if="$slots.default" class="button-content">
      <slot />
    </span>
    
    <i v-if="trailingIcon" :class="trailingIcon"></i>
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'outline', 'text', 'danger'].includes(value)
  },
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  },
  disabled: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  },
  fullWidth: {
    type: Boolean,
    default: false
  },
  icon: {
    type: String,
    default: ''
  },
  trailingIcon: {
    type: String,
    default: ''
  }
})

defineEmits(['click'])

const buttonClasses = computed(() => [
  'btn',
  `btn--${props.variant}`,
  `btn--${props.size}`,
  {
    'btn--disabled': props.disabled,
    'btn--loading': props.loading,
    'btn--full-width': props.fullWidth,
    'btn--icon-only': !$slots.default && (props.icon || props.trailingIcon)
  }
])
</script>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  font-family: inherit;
  line-height: 1;
}

/* Variants */
.btn--primary {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}

.btn--primary:hover:not(.btn--disabled) {
  background: #333333;
  border-color: #333333;
  transform: translateY(-1px);
}

.btn--secondary {
  background: var(--surface);
  color: var(--primary);
  border-color: var(--border);
}

.btn--secondary:hover:not(.btn--disabled) {
  background: var(--border);
  transform: translateY(-1px);
}

.btn--outline {
  background: transparent;
  color: var(--primary);
  border-color: var(--primary);
}

.btn--outline:hover:not(.btn--disabled) {
  background: var(--primary);
  color: white;
}

.btn--text {
  background: transparent;
  color: var(--primary);
  border-color: transparent;
  padding: var(--space-2) var(--space-3);
}

.btn--text:hover:not(.btn--disabled) {
  background: var(--surface);
}

.btn--danger {
  background: var(--error);
  color: white;
  border-color: var(--error);
}

.btn--danger:hover:not(.btn--disabled) {
  background: #dc2626;
  border-color: #dc2626;
}

/* Sizes */
.btn--small {
  padding: var(--space-2) var(--space-4);
  font-size: 12px;
}

.btn--medium {
  padding: var(--space-3) var(--space-6);
  font-size: 14px;
}

.btn--large {
  padding: var(--space-4) var(--space-8);
  font-size: 16px;
}

/* States */
.btn--disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}

.btn--disabled:hover {
  transform: none !important;
}

.btn--loading {
  cursor: wait;
}

.btn--full-width {
  width: 100%;
}

.btn--icon-only {
  padding: var(--space-3);
  aspect-ratio: 1;
}

/* Loading spinner */
.button-spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Icon styles */
.btn i {
  font-size: inherit;
}

/* Content */
.button-content {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

/* Focus styles */
.btn:focus {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.btn:focus:not(:focus-visible) {
  outline: none;
}
</style>