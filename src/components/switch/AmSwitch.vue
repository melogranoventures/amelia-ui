<template>
  <div
    :class="[
      `am-switch text-position-${props.textPosition} text-size-${props.textSize}`,
      { 'is-disabled': props.disabled }
    ]"
  >
    <ElSwitch
      v-model="localModelValue"
      v-bind="{ ...$props, ...$attrs }"
      @change="(eventValue: string | number | boolean) => $emit('change', eventValue)"
    />

    <div v-if="props.title || props.tooltip || props.description" class="am-switch__text-block">
      <div
        v-if="props.title || props.tooltip"
        class="am-switch__text-block__title am-flex am-align-items-center am-gap-4"
      >
        <slot name="icon" />
        <div
          v-if="props.title"
          :class="[titleTextClass, 'am-cursor-pointer']"
          @click="
            !props.disabled && [
              emit('update:modelValue', !props.modelValue),
              emit('change', !props.modelValue)
            ]
          "
        >
          {{ props.title }}
        </div>
        <AmTooltip v-if="props.tooltip" :content="props.tooltip" raw-content placement="top">
          <AmIcon
            name="question-circle"
            type="outline"
            size="xs"
            color="var(--map-base-danube-symbol-2)"
            @click.prevent
          />
        </AmTooltip>
      </div>

      <div
        v-if="props.description"
        :class="['am-switch__text-block__description', descriptionTextClass]"
      >
        {{ props.description }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AmTooltip from '@/components/tooltip/AmTooltip.vue'
import AmIcon from '@/components/icon/AmIcon.vue'

interface Props {
  modelValue?: boolean | string | number
  title?: string
  description?: string
  tooltip?: string
  textPosition?: 'left' | 'right'
  textSize?: 'default' | 'small'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  textPosition: 'right',
  textSize: 'default',
  disabled: false
})

const emit = defineEmits(['update:modelValue', 'change'])

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const titleTextClass = computed(() =>
  props.textSize === 'small' ? 'medium-14' : 'medium-16'
)

const descriptionTextClass = computed(() =>
  props.textSize === 'small' ? 'regular-12' : 'regular-14'
)
</script>

<style lang="scss">
$el: '.el-switch';

// Switch
.am-switch {
  display: flex;
  gap: 12px;
  width: 100%;
  align-self: center;
  align-items: flex-start;

  // Text Position
  &.text-position-left {
    flex-direction: row-reverse;
  }

  // Text Block
  &__text-block {
    // Title
    &__title {
      min-height: 24px;
    }

    // Switch Description
    & &__description {
      color: var(--map-base-yankees-text--1);
    }
  }

  // Text Size
  &.text-size-small {
    #{$el} {
      height: 20px;
    }

    .am-switch__text-block__title {
      min-height: 20px;
    }
  }

  // Element Switch
  #{$el} {
    flex-shrink: 0;
    height: 24px;

    // Core
    &__core {
      background-color: var(--theme-wb);
      border-color: var(--map-base-danube-stroke--2);
      height: 18px;
      min-width: 36px;
    }

    // Action
    &__action {
      background-color: var(--map-base-danube-fill--1);
      width: 14px;
      height: 14px;

      // RTL - Mirror the switch toggle position
      @include rtl {
        left: unset;
        right: 1px;
      }
    }

    // Input
    &__input {
      opacity: 0 !important;
    }

    // Focus
    #{$el}__input:focus-visible ~ #{$el}__core {
      border-color: var(--map-brand-primary-stroke-0);
      box-shadow: 0 0 0 4px var(--theme-main-brand-o40);
      outline: none;

      // Action
      #{$el}__action {
        background-color: var(--map-base-danube-fill-0);
      }
    }

    // Hover
    &:hover:not(.is-disabled):not(:has(#{$el}__input:focus-visible)) {
      // Core
      #{$el}__core {
        border-color: var(--map-base-danube-stroke--1);
      }

      // Action
      #{$el}__action {
        background-color: var(--map-base-danube-fill-0);
      }
    }
  }

  // Disabled
  &.is-disabled {
    #{$el} {
      opacity: 0.7;

      // Core
      #{$el}__core {
        background-color: var(--map-base-danube-fill--4);
        border-color: var(--map-base-danube-stroke--1);
      }

      #{$el}__action {
        background-color: var(--map-base-danube-fill--1);
        opacity: 0.5;
      }
    }

    // Text Block
    .am-switch__text-block {
      opacity: 0.5;
    }
  }

  // Checked
  #{$el}.is-checked {
    // Core
    #{$el}__core {
      background-color: var(--theme-main-brand-o20);
      border-color: transparent;
    }

    // Action
    #{$el}__action {
      background-color: var(--map-brand-primary-symbol-0);
      left: calc(100% - 15px);

      // RTL - Mirror the checked toggle position (move to left side)
      @include rtl {
        left: unset;
        right: calc(100% - 15px);
      }
    }

    // Focus
    #{$el}__input:focus-visible ~ #{$el}__core {
      border-color: var(--map-brand-primary-stroke-0);
      box-shadow: 0 0 0 4px var(--theme-main-brand-o40);
      outline: none;

      // Core
      #{$el}__core {
        border-color: var(--map-brand-primary-stroke-0);
      }

      // Action
      #{$el}__action {
        background-color: var(--map-brand-primary-symbol-0);
      }
    }

    // Hover
    &:hover:not(.is-disabled):not(:has(#{$el}__input:focus-visible)) {
      // Core
      #{$el}__core {
        border-color: var(--map-brand-primary-symbol-0);
      }

      // Action
      #{$el}__action {
        background-color: var(--map-brand-primary-symbol-1);
      }
    }

    // Disabled
    &.is-disabled {
      // Core
      #{$el}__core {
        background-color: var(--map-base-danube-fill--2);
        border-color: transparent;
      }

      #{$el}__action {
        background-color: var(--map-base-danube-fill-0);
        opacity: 1;
      }
    }
  }
}
</style>
