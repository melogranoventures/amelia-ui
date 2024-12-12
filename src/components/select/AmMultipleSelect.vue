<template>
  <AmSelect
    class="am-multi-select"
    ref="amSelectRef"
    v-model="localModelValue"
    v-bind="{ ...$props, ...$attrs }"
    multiple
  >
    <template v-for="option in options" :key="option.value">
      <!-- Parent -->
      <div
        v-if="option.children"
        class="am-multi-select__parent am-multi-select__item"
        @click.stop="onParentClick(option)"
      >
        <!-- Collapse Button -->
        <div
          class="am-multi-select__parent__collapse-button"
          :class="{ collapsed: collapsedParents.includes(option.value) }"
          @click.stop="toggleParentCollapse(option.value)"
        >
          <AmIcon
            name="arrow-down"
            category="arrows"
            type="outline"
            color="var(--map-base-danube-symbol-2)"
          />
        </div>
        <!-- /Collapse Button -->

        <!-- Label -->
        <div class="regular-14">{{ option.label }}</div>
        <!-- /Label -->

        <!-- Checkbox -->
        <AmCheckbox
          class="am-ml-auto"
          :indeterminate="isOptionIndeterminate(option)"
          :model-value="isOptionSelected(option)"
        />
        <!-- /Checkbox -->
      </div>
      <!-- /Parent -->

      <!-- Option -->
      <AmOption
        v-else
        :key="option.value"
        class="am-multi-select__children__items__child am-multi-select__item"
        :value="props.valueKey ? option : option.value"
        :label="option.label"
      >
        <span class="am-text-cut">{{ option.label }}</span>
        <AmCheckbox :model-value="isOptionSelected(option)" />
      </AmOption>
      <!-- /Option -->

      <!-- Children -->
      <div
        v-if="option.children"
        class="am-multi-select__children"
        :class="{ collapsed: collapsedParents.includes(option.value) }"
      >
        <div class="am-multi-select__children__items">
          <AmOption
            v-for="child in option.children"
            :key="child.value"
            class="am-multi-select__children__items__child am-multi-select__item"
            :value="props.valueKey ? child : child.value"
            :label="child.label"
          >
            <span class="am-text-cut">{{ child.label }}</span>
            <AmCheckbox :model-value="isOptionSelected(child)" />
          </AmOption>
        </div>
      </div>
      <!-- Children -->
    </template>
  </AmSelect>
</template>

<script setup lang="ts">
import { computed, ref, type Ref } from 'vue'

interface Option {
  value: string | number
  label: string
  children?: Option[]
}

interface Props {
  modelValue: (string | number | object)[]
  options: Option[]
  clearable?: boolean
  valueKey?: string
}

const props = withDefaults(defineProps<Props>(), {
  clearable: true
})

const emit = defineEmits(['update:modelValue'])

const amSelectRef: Ref = ref()
const collapsedParents = ref<(number | string)[]>([])

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const isOptionSelected = (option: Option) => {
  if (option.children) {
    return option.children.every((child) =>
      props.valueKey
        ? localModelValue.value.some((val) => val[props.valueKey] === child.value)
        : localModelValue.value.includes(child.value)
    )
  }

  return props.valueKey
    ? localModelValue.value.some((val) => val[props.valueKey] === option.value)
    : localModelValue.value.includes(option.value)
}

const isOptionIndeterminate = (option: Option) => {
  if (option.children) {
    const hasSelected = option.children.some((child) =>
      props.valueKey
        ? localModelValue.value.some((val) => val[props.valueKey] === child.value)
        : localModelValue.value.includes(child.value)
    )
    const allSelected = option.children.every((child) =>
      props.valueKey
        ? localModelValue.value.some((val) => val[props.valueKey] === child.value)
        : localModelValue.value.includes(child.value)
    )

    return hasSelected && !allSelected
  }

  return false
}

const onParentClick = (option: Option) => {
  const indeterminateOption = isOptionIndeterminate(option)

  for (const child of option.children) {
    if (indeterminateOption && isOptionSelected(child)) {
      continue
    }

    const valueIndex = props.valueKey
      ? localModelValue.value.findIndex((val) => val[props.valueKey] === child.value)
      : localModelValue.value.findIndex((val) => val === child.value)

    if (valueIndex === -1) {
      localModelValue.value.push(props.valueKey ? child : child.value)
    } else {
      localModelValue.value.splice(valueIndex, 1)
    }
  }
}

const toggleParentCollapse = (parentValue: number | string) => {
  const valueIndex = collapsedParents.value.findIndex(
    (collapsedParent) => collapsedParent === parentValue
  )

  valueIndex === -1
    ? collapsedParents.value.push(parentValue)
    : collapsedParents.value.splice(valueIndex, 1)
}
</script>

<style lang="scss">
// Multi Select
.am-multi-select {
  // Item
  &__item {
    display: flex;
    align-items: center;
    font-size: 16px;
    line-height: 22px;
    font-weight: 400;
    padding: 8px 16px;
    gap: 8px;

    // Tablet & Up
    @include tablet-and-up {
      margin: 0;
      font-size: 14px;
      line-height: 20px;
      gap: 4px;
    }
  }

  &__parent {
    cursor: pointer;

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
  &__children {
    margin-left: 24px;
    border-left: 1px solid var(--theme-divider);
    padding-left: 8px;
    display: grid;
    grid-template-rows: 1fr;
    transition: grid-template-rows 200ms;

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

  // Tag
  .el-tag {
    // Tag Info
    &.el-tag--info {
      padding: 2px 4px 2px 8px;
      background-color: var(--theme-main-danube-o20);
      color: var(--map-base-yankees-text-0);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    // Not Closable
    &:not(.is-closable) {
      padding: 2px 4px;
    }

    // Tag Close
    .el-tag__close {
      height: 16px;
      width: 16px;
      font-size: unset;
      border-radius: 4px;
      @include flipProperty('margin-left', 'margin-right', 4px);

      // SVG
      svg {
        display: none;
      }

      // Before
      &:before {
        display: flex;
        justify-content: center;
        align-items: center;
        font-style: normal;
        font-family: 'icomoon', serif;
        color: var(--map-base-danube-symbol-2);
        content: '\e900';
        font-weight: 400;
        height: 16px;
        width: 16px;
      }

      // Hover
      &:hover {
        background-color: var(--theme-main-danube-o20);
      }
    }
  }

  // Tag Icon
  .el-tag .el-icon {
    color: var(--map-base-yankees-text-0);
  }
}
</style>
