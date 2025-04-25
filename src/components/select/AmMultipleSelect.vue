<template>
  <AmSelect
    class="am-multi-select"
    ref="amSelectRef"
    v-model="localModelValue"
    v-bind="{ ...$props, ...$attrs }"
    multiple
    :automatic-dropdown="props.automaticDropdown"
  >
    <slot v-if="$slots.default" />
    <AmMultipleSelectOption
      v-else
      v-for="option in props.options"
      :model-value="localModelValue"
      :value-key="props.valueKey"
      :key="option.value"
      :option="option"
      @update:model-value="handleOptionUpdate"
    />
  </AmSelect>
</template>

<script setup lang="ts">
import { computed, ref, type Ref } from 'vue'
import AmMultipleSelectOption from '@/components/select/AmMultipleSelectOption.vue'

interface Props {
  modelValue?: (string | number | object)[]
  options?: MultiSelectOption[]
  clearable?: boolean
  valueKey?: string
  automaticDropdown?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  clearable: true
})

const emit = defineEmits(['update:modelValue'])

const amSelectRef: Ref = ref()

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const handleOptionUpdate = (value: (string | number | object)[]) => {
  emit('update:modelValue', value)
}
</script>

<style lang="scss">
// Multi Select
.am-multi-select {
  &.el-select.am-select {
    // Selected items
    .el-select__wrapper {
      gap: 24px;

      .el-select__selection {
        flex-wrap: nowrap;
      }
    }
  }
}

.el-select-dropdown {
  // Dropdown Item
  .am-multi-select__item {
    display: flex;
    align-items: center;
    font-size: 16px;
    line-height: 22px;
    font-weight: 400;
    padding: 6px 16px;
    gap: 8px;
    height: auto;

    // Tablet & Up
    @include tablet-and-up {
      margin: 0;
      font-size: 14px;
      line-height: 20px;
      gap: 4px;
    }

    &__subtitle {
      color: var(--map-base-yankees-text--1);
      font-size: 14px;
      @include tablet-and-up {
        font-size: 12px;
      }
    }
  }

  .am-multi-select__parent {
    cursor: pointer;
    padding: 8px 8px 8px 16px;

    // Collapse Button
    &__collapse-button {
      transition: 200ms ease;

      // Collapsed
      &.collapsed {
        rotate: -90deg;
      }
    }
  }

  // Children
  .am-multi-select__children {
    display: grid;
    grid-template-rows: 1fr;
    transition: grid-template-rows 200ms;
    @include flipProperty('padding-left', 'padding-right', 8px);
    @include flipProperty('border-left', 'border-right', 1px solid var(--theme-divider));
    @include flipProperty('margin-left', 'margin-right', 24px);

    // Collapsed
    &.collapsed {
      grid-template-rows: 0fr;
    }

    // Items
    &__items {
      overflow: hidden;

      // Child
      &__child {
        justify-content: space-between;
      }
    }
  }

  // Tag Icon
  .el-tag .el-icon {
    color: var(--map-base-yankees-text-0);
  }
}
</style>
