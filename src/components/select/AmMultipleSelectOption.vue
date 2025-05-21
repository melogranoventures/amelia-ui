<template>
  <!-- Parent -->
  <div
    v-if="option.children"
    class="am-multi-select__parent am-multi-select__item"
    @click.stop="onParentClick(option)"
  >
    <!-- Collapse Button -->
    <div
      class="am-multi-select__parent__collapse-button"
      :class="{ collapsed }"
      @click.stop="collapsed = !collapsed"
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
    :disabled="disabled"
  >
    <div>
      {{ option.label }}
      <div v-if="option.subtitle" class="am-multi-select__item__subtitle">
        {{ option.subtitle }}
      </div>
    </div>

    <AmCheckbox :model-value="isOptionSelected(option)" />
  </AmOption>
  <!-- /Option -->

  <!-- Children -->
  <div v-if="option.children" class="am-multi-select__children" :class="{ collapsed }">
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

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { MultiSelectOption } from '@/types/multi-select-option'

const props = defineProps<{
  option: MultiSelectOption
  modelValue: (string | number | object)[]
  valueKey?: string
  disabled?: boolean
}>()

const collapsed = ref<boolean>(false)

const emit = defineEmits(['update:modelValue'])

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const isOptionSelected = (option: MultiSelectOption) => {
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

const isOptionIndeterminate = (option: MultiSelectOption) => {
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

const onParentClick = (option: MultiSelectOption) => {
  const indeterminateOption = isOptionIndeterminate(option)
  const newValue = [...localModelValue.value]

  for (const child of option.children) {
    if (indeterminateOption && isOptionSelected(child)) {
      continue
    }

    const valueIndex = props.valueKey
      ? newValue.findIndex((val) => val[props.valueKey] === child.value)
      : newValue.findIndex((val) => val === child.value)

    if (valueIndex === -1) {
      newValue.push(props.valueKey ? child : child.value)
    } else {
      newValue.splice(valueIndex, 1)
    }
  }

  emit('update:modelValue', newValue)
}
</script>
