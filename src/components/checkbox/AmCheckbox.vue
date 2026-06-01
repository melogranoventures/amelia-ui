<template>
  <div
    class="am-checkbox"
    :class="[
      props.labelPosition === 'left' ? 'label-left' : 'label-right',
      props.fullWidth ? 'full-width' : ''
    ]"
  >
    <div class="am-checkbox__content">
      <ElCheckbox
        v-if="$slots.default"
        v-model="localModelValue"
        v-bind="{ ...$props, ...$attrs }"
        @input="(eventValue: string | number | boolean) => $emit('input', eventValue)"
        @change="(eventValue: string | number | boolean) => $emit('change', eventValue)"
      >
        <slot />
      </ElCheckbox>
      <ElCheckbox
        v-else
        v-model="localModelValue"
        v-bind="{ ...$props, ...$attrs }"
        @input="(eventValue: string | number | boolean) => $emit('input', eventValue)"
        @change="(eventValue: string | number | boolean) => $emit('change', eventValue)"
      />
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
    <span v-if="props.description" class="am-checkbox__description regular-14 text-secondary">
      {{ props.description }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  modelValue?: string | number | boolean
  labelPosition?: 'right' | 'left'
  tooltip?: string
  description?: string
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  labelPosition: 'right',
  fullWidth: false
})

const emit = defineEmits(['update:modelValue', 'input', 'change'])

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})
</script>

<style lang="scss">
$el: '.el-checkbox';

// Checkbox
.am-checkbox {
  -webkit-tap-highlight-color: transparent;
  display: flex;
  flex-direction: column;

  // Content
  &__content {
    display: flex;
    gap: 4px;
    align-items: center;
  }

  // Element Checkbox
  #{$el} {
    white-space: normal;
    display: flex;
    align-items: center;
    gap: 12px;
    -webkit-tap-highlight-color: transparent;
    min-height: 24px;
    height: unset;

    // Label
    #{$el}__label {
      color: var(--map-base-yankees-text-0);
      font-size: 16px;
      font-style: normal;
      font-weight: 500;
      line-height: 22px;
      display: flex;
      padding: 0;
    }

    // Input
    #{$el}__input {
      // Hover
      &:hover:not(.is-disabled) {
        // Not Checked
        &:not(.is-checked) {
          // Inner
          #{$el}__inner {
            border-color: var(--map-base-danube-stroke--1);
            box-shadow: 0px 2px 2px 0px rgba(20, 35, 61, 0.11) inset;
          }
        }

        // Checked
        &.is-checked {
          // Inner
          #{$el}__inner {
            border-color: var(--map-brand-primary-stroke-1);
          }
        }

        // Indeterminate
        &.is-indeterminate {
          // Inner
          #{$el}__inner {
            border-color: var(--map-brand-primary-stroke-1);
            box-shadow: none;
          }
        }

        // Inner
        #{$el}__inner {
          // After & Before
          &:after,
          &:before {
            background-color: var(--map-brand-primary-fill-1);
            border-color: var(--map-brand-primary-fill-1);
          }
        }
      }

      // Checked
      &.is-checked {
        // Inner
        #{$el}__inner {
          border-color: var(--map-brand-primary-stroke-0);

          // After
          &:after {
            content: '';
            width: 10px;
            height: 10px;
            border-radius: 2px;
            transform: translate(-50%, -50%);
            background-color: var(--map-brand-primary-fill-0);
            top: 50%;
            left: 50%;
            border-color: var(--map-brand-primary-fill-0);
          }
        }
      }

      // Focus
      input:focus-visible + .el-checkbox__inner {
        box-shadow: 0 0 0 4px #{hex-to-rgba($primitive-accent-sky-blue-0, 0.4)};
        border-color: var(--map-brand-primary-stroke-0);
        outline: none;
      }

      // Disabled
      &.is-disabled {
        opacity: 0.5;

        // Inner
        #{$el}__inner {
          border: 1px solid var(--map-base-danube-stroke--1);
          background: var(--map-base-danube-fill--4);
          box-shadow: 0px 1px 1px 0px rgba(115, 134, 169, 0.06);

          // After
          &::after {
            background-color: var(--map-base-danube-fill--1);
          }
        }
      }

      // Indeterminate
      &.is-indeterminate {
        // Inner
        #{$el}__inner {
          border-color: var(--map-brand-primary-stroke-0);

          // Before
          &:before {
            content: '';
            width: 10px;
            height: 2px;
            border-radius: 30px;
            transform: translate(-50%, -50%);
            background-color: var(--map-brand-primary-fill-0);
            top: 50%;
            left: 50%;
            right: unset;
          }
        }
      }

      // Inner
      #{$el}__inner {
        width: 16px;
        height: 16px;
        border-radius: 4px;
        border: 1px solid var(--map-base-danube-stroke--2);
        background: var(--theme-wb);
        transition:
          border-color 0.25s cubic-bezier(0.71, -0.46, 0.29, 1.46),
          background-color 0.25s cubic-bezier(0.71, -0.46, 0.29, 1.46),
          outline 0.25s cubic-bezier(0.71, -0.46, 0.29, 1.46),
          box-shadow 0.25s cubic-bezier(0.71, -0.46, 0.29, 1.46);

        // After
        &::after {
          content: '';
          background-color: transparent;
          transform: none;
          border: none;
          outline: none;
          height: 0;
          transition:
            border-color 0.25s cubic-bezier(0.71, -0.46, 0.29, 1.46),
            background-color 0.25s cubic-bezier(0.71, -0.46, 0.29, 1.46),
            outline 0.25s cubic-bezier(0.71, -0.46, 0.29, 1.46),
            box-shadow 0.25s cubic-bezier(0.71, -0.46, 0.29, 1.46);
        }
      }

      // Original
      #{$el}__original {
        height: 16px;
        width: 16px;
        margin: 0;

        // Before
        &:before {
          display: none;
        }

        // Disabled
        &:disabled {
          opacity: 0;
        }
      }
    }
  }

  // Label Left
  &.label-left {
    // Element Checkbox
    #{$el} {
      // Input
      #{$el}__input {
        order: 2;
      }

      // Label
      #{$el}__label {
        order: 1;
      }
    }

    // Description
    .am-checkbox__description {
      @include flipProperty('margin-left', 'margin-right', 0);
    }
  }

  // Description
  &__description {
    font-size: 12px;
    color: var(--map-base-yankees-text-1);
    @include flipProperty('margin-left', 'margin-right', 28px);
  }

  // Full Width
  &.full-width {
    // Element Checkbox
    .el-checkbox {
      width: 100%;
    }
  }
}
</style>
