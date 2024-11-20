<template>
<AmSelect
  class="am-multi-select"
  ref="amSelectRef"
  v-model="localModelValue"
  v-bind="{ ...$props, ...$attrs }"
  multiple
  collapse-tags
  collapse-tags-tooltip
>
  <template v-for="option in options">
    <div
      class="am-multi-select__parent am-multi-select__item"
      @click="onParentClick(option)"
    >
      <AmButtonOption
        v-if="option.children"
        type="ghost"
        icon-start-type="outline"
        icon-start="arrow-down"
        icon-start-category="arrows"
        size="xxs"
        class="am-multi-select__parent__collapse-button"
        :class="{ collapsed: collapsedParents.includes(option.value) }"
        @click.stop="toggleParentCollapse(option.value)"
      />

      <div>{{ option.label }}</div>

      <AmCheckbox
        class="am-ml-auto"
        :indeterminate="isOptionIndeterminate(option)"
        :model-value="isOptionSelected(option)"
      />
    </div>

    <div
      class="am-multi-select__children"
      :class="{ collapsed: collapsedParents.includes(option.value) }"
    >
      <AmOption
        v-for="child in option.children"
        :key="child.id"
        class="am-multi-select__children__child am-multi-select__item"
        :value="child.value"
        :label="child.label"
      >
        <span>{{ child.label }}</span>
        <AmCheckbox :model-value="isOptionSelected(child)" />
      </AmOption>
    </div>
  </template>
</AmSelect>
</template>

<script setup lang="ts">
import { computed, ref, type Ref } from 'vue'
import AmCheckbox from '@/components/checkbox/AmCheckbox.vue'
import AmButtonOption from '@/components/button/AmButtonOption.vue'

interface Props {
  modelValue: []
  options: {
    label: string
    value: string | number
    children?: {
      label: string
      value: string | number
    }[]
  }[]
}

const props = withDefaults(defineProps<Props>(), {
  clearable: true
})

const emit = defineEmits(['update:modelValue'])

const amSelectRef: Ref = ref()
const collapsedParents = ref<number[]>([])

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    console.log(value)
    emit('update:modelValue', value)
  }
})

const isOptionSelected = (option: Option) => {
  if (option.children) {
    return option.children.every((child) =>
      (localModelValue.value).includes(child.value)
    )
  }

  return localModelValue.value.includes(option.value)
}

const isOptionIndeterminate = (option: Option) => {
  if (option.children) {
    return (
      !option.children.every((child) =>
        localModelValue.value.includes(child.value)
      ) &&
      option.children.some((child) =>
        localModelValue.value.includes(child.value)
      )
    )
  }

  return false
}

const onParentClick = (option: Option) => {
  const indeterminateOption = isOptionIndeterminate(option)

  for (const child of option.children) {
    if (indeterminateOption && isOptionSelected(child)) {
      continue
    }

    const valueIndex = localModelValue.value.findIndex((modelValue) => modelValue === child.value)

    if (valueIndex === -1) {
      localModelValue.value.push(child.value)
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
    : collapsedParents.value.splice(valueIndex, 1);
}
</script>

<style scoped lang="scss">
.am-multi-select {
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

    &__child {
      justify-content: space-between;
    }
  }
}
</style>
