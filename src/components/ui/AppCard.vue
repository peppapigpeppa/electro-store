<template>
  <div :class="cardClasses">
    <div v-if="$slots.header || title" class="card-header">
      <slot name="header">
        <h3 v-if="title" class="card-title">{{ title }}</h3>
      </slot>
      
      <div v-if="$slots.actions" class="card-actions">
        <slot name="actions" />
      </div>
    </div>
    
    <div v-if="$slots.media" class="card-media">
      <slot name="media" />
    </div>
    
    <div class="card-content">
      <slot />
    </div>
    
    <div v-if="$slots.footer" class="card-footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  variant: {
    type: String,
    default: 'elevated',
    validator: (value) => ['elevated', 'outlined', 'filled'].includes(value)
  },
  padding: {
    type: String,
    default: 'medium',
    validator: (value) => ['none', 'small', 'medium', 'large'].includes(value)
  },
  hoverable: {
    type: Boolean,
    default: false
  }
})

const cardClasses = computed(() => [
  'card',
  `card--${props.variant}`,
  `card--padding-${props.padding}`,
  {
    'card--hoverable': props.hoverable
  }
])
</script>

<style scoped>
.card {
  background: var(--background);
  border-radius: var(--radius-lg);
  transition: all 0.3s ease;
  overflow: hidden;
}

/* Variants */
.card--elevated {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid transparent;
}

.card--outlined {
  border: 1px solid var(--border);
  box-shadow: none;
}

.card--filled {
  background: var(--surface);
  border: 1px solid transparent;
  box-shadow: none;
}

/* Padding */
.card--padding-none {
  padding: 0;
}

.card--padding-small {
  padding: var(--space-4);
}

.card--padding-medium {
  padding: var(--space-6);
}

.card--padding-large {
  padding: var(--space-8);
}

/* Hover effect */
.card--hoverable:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

/* Header */
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--border);
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--primary);
  margin: 0;
  line-height: 1.3;
}

.card-actions {
  display: flex;
  gap: var(--space-2);
  align-items: center;
}

/* Media */
.card-media {
  margin: calc(-1 * var(--space-6)) calc(-1 * var(--space-6)) var(--space-6);
}

.card--padding-none .card-media,
.card--padding-small .card-media,
.card--padding-large .card-media {
  margin: 0;
}

.card--padding-none .card-media {
  margin-bottom: 0;
}

.card--padding-small .card-media {
  margin-bottom: var(--space-4);
}

.card--padding-large .card-media {
  margin-bottom: var(--space-8);
}

/* Content */
.card-content {
  color: var(--secondary);
  line-height: 1.5;
}

.card-content :deep(*) {
  margin-top: 0;
  margin-bottom: var(--space-3);
}

.card-content :deep(*:last-child) {
  margin-bottom: 0;
}

/* Footer */
.card-footer {
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
}

/* Responsive */
@media (max-width: 768px) {
  .card-header {
    flex-direction: column;
    gap: var(--space-3);
    align-items: stretch;
  }
  
  .card-actions {
    justify-content: flex-end;
  }
  
  .card-footer {
    flex-direction: column;
    align-items: stretch;
    gap: var(--space-3);
  }
}
</style>