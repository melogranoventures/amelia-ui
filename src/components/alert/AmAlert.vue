<template>
  <div
    class="am-alert"
    :class="['am-alert__type__' + props.type, { 'am-alert--full-width': props.fullWidth }]"
  >
    <div class="am-alert__icon">
      <AmIcon :name="getIconName()" :color="getIconColor()" size="xs" />
    </div>
    <div>
      <div v-if="props.title" class="am-alert__title medium-12">{{ props.title }}</div>
      <div v-if="props.description" class="am-alert__desc regular-12">{{ props.description }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  type?: 'info' | 'success' | 'warning' | 'error' | 'neutral'
  title?: string
  description?: string
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'info',
  fullWidth: false
})

const getIconName = () => {
  if (props.type === 'success') {
    return 'check-circle'
  }

  if (props.type === 'warning') {
    return 'warning'
  }

  if (props.type === 'error') {
    return 'close-circle'
  }

  return 'info'
}

const getIconColor = () => {
  if (props.type === 'success') {
    return 'var(--map-status-success-symbol-2)'
  }

  if (props.type === 'warning') {
    return 'var(--map-status-warning-symbol-2)'
  }

  if (props.type === 'error') {
    return 'var(--map-status-error-symbol-2)'
  }

  if (props.type === 'neutral') {
    return 'var(--map-base-danube-symbol-2)'
  }

  return 'var(--map-accent-sky-blue-symbol-2)'
}
</script>

<style lang="scss">
// Alert
.am-alert {
  display: inline-flex;
  padding: 8px 16px;
  align-items: flex-start;
  gap: 8px;
  border-radius: 4px;
  border: 1px solid var(--map-accent-sky-blue-stroke--2);
  background: var(--map-accent-sky-blue-fill--4);
  align-self: flex-start;
  box-sizing: border-box;

  $title_and_desc: '.am-alert__title, .am-alert__desc';

  // Full Width Modifier
  &--full-width {
    display: flex;
    width: 100%;
    align-self: stretch;
  }

  // Content
  #{$title_and_desc} {
    color: var(--map-accent-sky-blue-symbol-2);
    text-align: start;
  }

  // Icon
  &__icon {
    display: flex;
  }

  // Type
  &__type {
    // Success
    &__success {
      border: 1px solid var(--map-status-success-stroke--2);
      background: var(--map-status-success-fill--4);

      // Content
      #{$title_and_desc} {
        color: var(--map-status-success-symbol-2);
      }
    }

    // Warning
    &__warning {
      border: 1px solid var(--map-status-warning-stroke--2);
      background: var(--map-status-warning-fill--4);

      // Content
      #{$title_and_desc} {
        color: var(--map-status-warning-symbol-2);
      }
    }

    // Error
    &__error {
      border: 1px solid var(--map-status-error-stroke--2);
      background: var(--map-status-error-fill--4);

      // Content
      #{$title_and_desc} {
        color: var(--map-status-error-symbol-2);
      }
    }

    &__neutral {
      border: 1px solid var(--theme-main-danube-o60);
      background: var(--theme-main-danube-o10);

      // Content
      #{$title_and_desc} {
        color: var(--map-base-yankees-text-0);
      }
    }
  }

  // Icon
  .am-icon {
    height: 16px;
    width: 16px;
  }
}
</style>
