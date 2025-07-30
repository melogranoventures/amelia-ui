<template>
  <div
    class="am-alert"
    :class="['am-alert__type__' + props.type, { 'am-alert--full-width': props.fullWidth }]"
  >
    <!-- Content -->
    <div class="am-alert__content">
      <!-- Content Header -->
      <div v-if="props.title" class="am-alert__content-header">
        <!-- Icon -->
        <div v-if="props.showIcon" class="am-alert__icon">
          <AmIcon :name="getIconName()" :color="getIconColor()" size="xxl" outer-size="18px" />
        </div>
        <!-- /Icon -->

        <!-- Title -->
        <div class="am-alert__title medium-14">{{ props.title }}</div>
        <!-- /Title -->
      </div>
      <!-- /Content Header -->

      <!-- Content Description -->
      <div
        v-if="props.description && !slots.description"
        class="am-alert__desc am-flex am-gap-4 am-align-items-start am-flex-1 am-min-width-0"
      >
        <!-- Icon -->
        <div v-if="props.showIcon && !props.title" class="am-alert__icon">
          <AmIcon :name="getIconName()" :color="getIconColor()" size="xxl" outer-size="18px" />
        </div>
        <!-- /Icon -->

        <!-- Description with Tooltip -->
        <div class="am-flex am-gap-6 am-align-items-center am-flex-1 am-min-width-0">
          <!-- Description -->
          <div class="am-alert__desc regular-14">
            {{ props.description }}
          </div>
          <!-- /Description -->

          <!-- Description Tooltip -->
          <AmTooltip
            v-if="props.descriptionTooltip"
            :content="props.descriptionTooltip"
            placement="top"
          >
            <AmIcon
              :color="getIconColor()"
              name="question-circle"
              outer-size="16px"
              @click.prevent
            />
          </AmTooltip>
          <!-- /Description Tooltip -->
        </div>
        <!-- /Description with Tooltip -->
      </div>
      <!-- /Content Description -->

      <!-- Content Description (Slot) -->
      <div v-if="slots.description" class="am-alert__desc regular-14">
        <slot name="description" />
      </div>
      <!-- /Content Description (Slot) -->
    </div>
    <!-- /Content -->

    <!-- Actions -->
    <div v-if="props.action">
      <AmButtonAction
        type="border"
        :priority="getActionPriority()"
        size="xs"
        @click="props.action()"
      >
        {{ props.actionText }}
      </AmButtonAction>
    </div>
    <!-- /Actions -->
  </div>
</template>

<script setup lang="ts">
import { useSlots } from 'vue'

interface Props {
  type?: 'info' | 'success' | 'warning' | 'error' | 'neutral'
  title?: string
  description?: string
  descriptionTooltip?: string
  fullWidth?: boolean
  showIcon?: boolean
  action?: () => void
  actionText?: string
}

const slots = useSlots()

const props = withDefaults(defineProps<Props>(), {
  type: 'info',
  fullWidth: false,
  showIcon: true,
  descriptionTooltip: undefined,
  action: undefined,
  actionText: undefined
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
    return 'var(--map-status-success-symbol-1)'
  }

  if (props.type === 'warning') {
    return 'var(--map-status-warning-symbol-1)'
  }

  if (props.type === 'error') {
    return 'var(--map-status-error-symbol-1)'
  }

  if (props.type === 'neutral') {
    return 'var(--map-base-danube-symbol-2)'
  }

  return 'var(--map-accent-sky-blue-symbol-1)'
}

const getActionPriority = () => {
  if (props.type === 'neutral') {
    return 'secondary'
  } else if (props.type === 'success') {
    return 'success'
  } else if (props.type === 'warning') {
    return 'warning'
  } else if (props.type === 'error') {
    return 'danger'
  }

  return 'primary'
}
</script>

<style lang="scss">
// Alert
.am-alert {
  display: inline-flex;
  padding: 16px;
  align-items: center;
  gap: 8px;
  border-radius: 8px;
  border: 1px solid var(--map-accent-sky-blue-stroke--2);
  background: var(--theme-accent-sky-blue-o10);
  align-self: flex-start;
  box-sizing: border-box;
  justify-content: space-between;
  max-width: 100%;
  flex-wrap: wrap;

  $title_and_desc: '.am-alert__title, .am-alert__desc';
  $title: '.am-alert__title';
  $desc: '.am-alert__desc';

  // Full Width Modifier
  &--full-width {
    display: flex;
    width: 100%;
    align-self: stretch;
  }

  // Content
  &__content {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  // Content Header
  &__content-header {
    display: flex;
    align-items: flex-start;
    gap: 6px;

    // Icon
    .am-alert__icon {
      margin-top: 1px;
    }
  }

  // Content Description
  &__desc {
    word-break: break-word;

    // Icon
    .am-alert__icon {
      margin-top: 1px;
    }
  }

  // Content
  #{$title_and_desc} {
    color: var(--map-accent-sky-blue-symbol-1);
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
      background: var(--theme-accent-success-o10);

      // Content
      #{$title_and_desc} {
        color: var(--map-status-success-symbol-1);
      }
    }

    // Warning
    &__warning {
      border: 1px solid var(--map-status-warning-stroke--2);
      background: var(--theme-accent-warning-o10);

      // Content
      #{$title_and_desc} {
        color: var(--map-status-warning-symbol-1);
      }
    }

    // Error
    &__error {
      border: 1px solid var(--map-status-error-stroke--2);
      background: var(--theme-accent-error-o10);

      // Content
      #{$title_and_desc} {
        color: var(--map-status-error-symbol-1);
      }
    }

    // Neutral
    &__neutral {
      border: 1px solid var(--theme-main-danube-o60);
      background: var(--theme-main-danube-o10);

      // Title
      #{$title} {
        color: var(--map-base-yankees-text-0);
      }

      // Description
      #{$desc} {
        color: var(--map-base-yankees-text--1);
      }
    }
  }
}
</style>
