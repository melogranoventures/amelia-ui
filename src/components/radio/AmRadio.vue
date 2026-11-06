<template>
  <ElRadio
    v-if="$slots.default"
    class="am-radio"
    :class="[
      props.labelPosition === 'left' ? 'label-left' : 'label-right',
      { 'with-description': props.description }
    ]"
    v-model="localModelValue"
    v-bind="{ ...$props, ...$attrs }"
    @change="(eventValue: string | number | boolean) => $emit('change', eventValue)"
  >
    <div class="am-flex am-align-items-center am-gap-4">
      <slot />
      <span v-if="props.description" class="am-radio__description">{{ props.description }}</span>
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
  </ElRadio>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  modelValue?: string | number | boolean
  labelPosition?: 'right' | 'left'
  description?: string
  tooltip?: string
}

const props = withDefaults(defineProps<Props>(), {
  labelPosition: 'right'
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
</script>

<style lang="scss">
// Radio
.am-radio {
  // Element Radio
  &.el-radio {
    display: flex;
    flex-direction: row;
    gap: 12px;
    margin-right: 0;
    height: unset;
    min-height: 24px;
    white-space: normal;

    // Input
    .el-radio__input {
      margin-right: 0;
      padding: 4px 0;

      // Original
      .el-radio__original {
        // Focus Visible
        &:focus-visible {
          // Inner
          + .el-radio__inner {
            box-shadow: 0 0 0 4px var(--theme-main-brand-o40);
            outline: none;
          }
        }
      }

      // Inner
      .el-radio__inner {
        background-color: var(--theme-wb);
        border-color: var(--map-base-danube-stroke--2);
        height: 16px;
        width: 16px;
        @include transition();

        // After
        &::after {
          background-color: var(--theme-wb);
        }
      }

      // Hover
      &:hover:where(:not(.is-disabled)) {
        // Inner
        .el-radio__inner {
          border-color: var(--map-base-danube-stroke--1);
          box-shadow: 0px 2px 2px 0px rgba(20, 35, 61, 0.11) inset;
        }
      }

      // Checked
      &.is-checked {
        // Inner
        .el-radio__inner {
          border-color: var(--map-brand-primary-stroke-0);
          background-color: var(--map-brand-primary-symbol-0);
        }
      }

      // Disabled
      &.is-disabled {
        opacity: 0.5;

        // Inner
        .el-radio__inner {
          border-color: var(--map-base-danube-stroke--2);
          background-color: var(--map-base-danube-fill--4);
          box-shadow: 0px 1px 1px 0px rgba(115, 134, 169, 0.06);

          // After
          &::after {
            background-color: var(--theme-wb);
          }
        }

        // Checked
        &.is-checked .el-radio__inner {
          background-color: var(--map-base-danube-fill--2);
        }
      }
    }

    // Label
    .el-radio__label {
      padding: 0;
      color: var(--theme-main-text-0);
      font-size: 16px;
      font-weight: 500;
      display: flex;
      line-height: 22px;
      flex-direction: column;
    }

    // Disabled Label & Description
    &.is-disabled .el-radio__label {
      color: var(--theme-main-text-0);
      opacity: 0.5;
    }

    // Label Position
    &.label-left {
      // Input
      .el-radio__input {
        order: 2;
      }

      // Label
      .el-radio__label {
        order: 1;
      }
    }
  }

  // With Description
  &.with-description {
    align-items: flex-start;
  }

  // Description
  &__description {
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    color: var(--theme-main-text--1);
  }
}
</style>
