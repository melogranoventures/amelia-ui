<template>
  <ElSteps
    v-model:active="localActive"
    v-bind="{ ...filteredProps, ...$attrs }"
    :class="['am-steps', `am-steps--${variant}`, { 'am-steps--full-width': fullWidth }]"
  >
    <slot />
  </ElSteps>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  active?: number
  variant?: 'd' | 'l'
  fullWidth?: boolean
  direction?: 'horizontal' | 'vertical'
  simple?: boolean
  finishStatus?: 'wait' | 'process' | 'finish' | 'error' | 'success'
  processStatus?: 'wait' | 'process' | 'finish' | 'error' | 'success'
  alignCenter?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'l',
  fullWidth: true,
  direction: 'horizontal',
  simple: false,
  finishStatus: 'finish',
  processStatus: 'process',
  alignCenter: false
})

const emit = defineEmits(['update:active', 'change'])

const localActive = computed({
  get() {
    return props.active
  },
  set(value) {
    emit('update:active', value)
    emit('change', value)
  }
})

// Filter out fullWidth from props to avoid passing it to ElSteps
const filteredProps = computed(() => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { fullWidth, variant, ...rest } = props
  return rest
})
</script>

<style lang="scss">
// Steps
.am-steps {
  .el-step__title {
    font-size: 12px;
    line-height: 16px;
    font-weight: 500;
    color: var(--map-base-danube-symbol-0);

    &.is-process {
      color: var(--map-brand-primary-symbol-0);
    }
  }

  .el-step__line {
    background: var(--theme-main-danube-o50);
  }

  .el-step.is-horizontal .el-step__line {
    top: 9px;
  }

  .el-step__icon {
    height: 20px;
    width: 20px;
    border: 1px solid;

    .el-step__icon-inner:not(.el-icon) {
      display: none;
    }
  }

  .el-step__head {
    height: 20px;
    margin-bottom: 2px;

    &.is-wait {
      color: var(--map-base-danube-stroke-0);
    }

    &.is-process {
      color: var(--map-brand-primary-fill-0);

      .el-step__icon {
        border: 6px solid;
      }

      .el-step__title {
        color: var(--map-brand-primary-symbol-0);
      }
    }

    &.is-success {
      color: var(--map-brand-primary-fill-0);

      .el-step__line {
        background: var(--map-brand-primary-fill-0);
      }

      .el-step__icon {
        border-radius: 50%;
        background-color: var(--map-brand-primary-fill-0);
        border: 1px solid var(--map-brand-primary-fill-0);

        .el-icon {
          color: var(--primitive-white);
        }
      }
    }
  }
}
</style>

