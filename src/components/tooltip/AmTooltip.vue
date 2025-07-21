<template>
  <div class="am-tooltip">
    <ElTooltip
      v-model="localModelValue"
      popper-class="am-tooltip-popper"
      :effect="props.effect"
      v-bind="$attrs"
      :hide-after="props.hideAfter"
      :popper-options="{
        modifiers: [
          {
            name: 'maxWidth',
            enabled: true,
            fn: ({ state }) => {
              state.styles.popper.maxWidth = props.maxWidth
            },
            phase: 'beforeWrite',
            requires: ['computeStyles']
          }
        ]
      }"
    >
      <slot />
    </ElTooltip>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  modelValue?: boolean
  effect?: 'dark' | 'light'
  maxWidth?: string
  hideAfter?: number
}

const props = withDefaults(defineProps<Props>(), {
  effect: 'light',
  maxWidth: '320px',
  hideAfter: 0
})

const emit = defineEmits(['update:modelValue'])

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
// Tooltip Popper
.am-tooltip-popper {
  // Element Popper
  &.el-popper {
    box-shadow: var(--shadow-100);
    border-radius: 8px;
    border: none;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: 16px;
    padding: 8px 12px;
    background: var(--theme-ground-level-2-background);
    color: var(--map-base-yankees-text-0);
    word-break: break-word;

    // Arrow
    .el-popper__arrow {
      // Before
      &::before {
        border: none;
        background: var(--theme-ground-level-2-background);
      }
    }

    // Light
    &.is-light {
      background: var(--theme-bw);
      color: var(--theme-wb);

      // Arrow
      .el-popper__arrow::before {
        background: var(--theme-bw);
      }
    }
  }
}
</style>
