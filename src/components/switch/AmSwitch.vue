<template>
  <div
    :class='[`am-switch text-position-${ props.textPosition }`, { "is-disabled": props.disabled }]'
  >
    <ElSwitch
      v-model="localModelValue"
      v-bind="{ ...$props, ...$attrs }"
      @change="(eventValue: string | number | boolean) => $emit('change', eventValue)"
    />

    <div
      v-if="props.title || props.tooltip || props.description"
      class="am-switch__text-block"
    >
      <div
        v-if="props.title || props.tooltip"
        class="am-switch__text-block__title am-flex am-align-items-center am-gap-4"
      >
        <div v-if="props.title" class="medium-16">{{ props.title }}</div>
        <AmTooltip
          v-if="props.tooltip"
          :content="props.tooltip"
          raw-content
          placement="top"
        >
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
        class="am-switch__text-block__description regular-14"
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
  modelValue?: boolean | string | number,
  title?: string,
  description?: string,
  tooltip?: string,
  textPosition?: 'left' | 'right',
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  textPosition: 'right',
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
</script>

<style lang="scss">
$el: '.el-switch';

// Switch
.am-switch {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: max-content;

  &.text-position-left {
    flex-direction: row-reverse;
  }

  &__text-block {
    &__title {
      height: 24px;
    }

    // Switch Description
    & &__description {
      color: var(--map-base-yankees-text--1);
    }
  }

  // Element Switch
  #{$el} {
    height: 24px;

    &__core {
      background-color: var(--theme-wb);
      border-color: var(--map-base-danube-stroke--2);
      height: 18px;
    }

    &__action {
      background-color: var(--map-base-danube-fill--1);
      width: 14px;
      height: 14px;
    }

    #{$el}__input:focus-visible ~ #{$el}__core {
      border-color: var(--map-brand-primary-stroke-0);
      box-shadow: 0 0 0 4px var(--theme-main-brand-o40);
      outline: none;
    }

    &:hover {
      #{$el}__core {
        border-color: var(--map-base-danube-stroke--1);
      }

      #{$el}__action {
        background-color: var(--map-base-danube-fill-0);
      }
    }
  }

  #{$el}.is-checked {
    #{$el}__core {
      background-color: var(--theme-main-brand-o20);
      border-color: var(--theme-main-brand-o20);
    }

    #{$el}__action {
      background-color: var(--map-brand-primary-symbol-0);
      left: calc(100% - 15px);
    }

    #{$el}__input:focus-visible ~ #{$el}__core {
      border-color: var(--map-brand-primary-stroke-0);
      box-shadow: 0 0 0 4px var(--theme-main-brand-o40);
      outline: none;
    }

    &:hover {
      #{$el}__core {
        border-color: var(--map-brand-primary-symbol-0);
      }

      #{$el}__action {
        background-color: var(--map-brand-primary-symbol-1);
      }
    }
  }

  &.is-disabled {
    #{$el} {
      opacity: 0.7;
    }

    .am-switch__text-block {
      opacity: 0.5;
    }
  }
}
</style>
