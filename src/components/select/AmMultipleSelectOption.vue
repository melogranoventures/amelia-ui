<template>
  <!-- Parent -->
  <AmOption
    v-if="option.children"
    class="am-multi-select__parent am-multi-select__item"
    :class="{ 'is-disabled': isOptionDisabled(option) }"
    @click.stop="onParentClick(option)"
  >
    <!-- Collapse Button -->
    <AmButtonOption
      class="am-multi-select__parent__collapse-button"
      type="ghost"
      icon-start-type="outline"
      icon-start="arrow-down"
      icon-start-category="arrows"
      size="xxs"
      :class="{ collapsed }"
      prevent-blur
      @click.stop="collapsed = !collapsed"
    />
    <!-- /Collapse Button -->

    <!-- Label -->
    <div class="regular-14">{{ option.label }}</div>
    <!-- /Label -->

    <!-- Checkbox -->
    <AmCheckbox
      class="am-ml-auto"
      :indeterminate="isOptionIndeterminate(option)"
      :model-value="isOptionSelected(option)"
      :disabled="isOptionDisabled(option)"
    />
    <!-- /Checkbox -->
  </AmOption>
  <!-- /Parent -->

  <!-- Regular Option without children -->
  <AmOption
    v-else
    :key="option.value"
    class="am-multi-select__children__items__child am-multi-select__item"
    :value="props.valueKey ? option : option.value"
    :label="option.label"
    :disabled="isOptionDisabled(option)"
    @click="() => emit('change', option.value)"
  >
    <div>
      {{ option.label }}
      <div v-if="option.subtitle" class="am-multi-select__item__subtitle">
        {{ option.subtitle }}
      </div>
    </div>

    <AmCheckbox :disabled="isOptionDisabled(option)" :model-value="isOptionSelected(option)" />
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
        :disabled="isOptionDisabled(child)"
        @click="() => emit('change', child.value)"
      >
        <span class="am-text-cut">{{ child.label }}</span>
        <AmCheckbox :disabled="isOptionDisabled(child)" :model-value="isOptionSelected(child)" />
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
  disabledValues?: (string | number | object)[]
}>()

const collapsed = ref<boolean>(false)

const emit = defineEmits(['update:modelValue', 'change'])

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('change', value)
    emit('update:modelValue', value)
  }
})

const isOptionDisabled = (option: MultiSelectOption) => {
  if (props.disabled) return true

  if (props.disabledValues) {
    if (option.children) {
      return option.children.every((child) =>
        props.disabledValues.some((disabledValue) =>
          props.valueKey
            ? disabledValue[props.valueKey] === child.value
            : disabledValue === child.value
        )
      )
    }

    return props.disabledValues.some((disabledValue) => {
      return props.valueKey
        ? disabledValue[props.valueKey] === option.value
        : disabledValue === option.value
    })
  }

  return false
}

const isOptionSelected = (option: MultiSelectOption) => {
  if (option.children) {
    const filteredChildren = props.disabled
      ? option.children
      : option.children.filter((child) => !isOptionDisabled(child))

    return (
      filteredChildren.length &&
      filteredChildren.every((child) =>
        props.valueKey
          ? localModelValue.value.some((val) => val[props.valueKey] === child.value)
          : localModelValue.value.includes(child.value)
      )
    )
  }

  return props.valueKey
    ? localModelValue.value.some((val) => val[props.valueKey] === option.value)
    : localModelValue.value.includes(option.value)
}

const isOptionIndeterminate = (option: MultiSelectOption) => {
  const filteredOption = {
    ...option,
    children: props.disabled
      ? option.children
      : option.children.filter((child) => !isOptionDisabled(child))
  }

  if (filteredOption.children) {
    const hasSelected = filteredOption.children.some((child) =>
      props.valueKey
        ? localModelValue.value.some((val) => val[props.valueKey] === child.value)
        : localModelValue.value.includes(child.value)
    )
    const allSelected = filteredOption.children.every((child) =>
      props.valueKey
        ? localModelValue.value.some((val) => val[props.valueKey] === child.value)
        : localModelValue.value.includes(child.value)
    )

    return hasSelected && !allSelected
  }

  return false
}

const onParentClick = (option: MultiSelectOption) => {
  const newValue = [...localModelValue.value]

  option.children.forEach((child) => {
    if ((isOptionIndeterminate(option) && isOptionSelected(child)) || isOptionDisabled(child)) {
      return
    }

    const valueIndex = props.valueKey
      ? newValue.findIndex((val) => val[props.valueKey] === child.value)
      : newValue.indexOf(child.value)

    if (valueIndex === -1) {
      newValue.push(props.valueKey ? child : child.value)
    } else {
      newValue.splice(valueIndex, 1)
    }
  })

  emit('update:modelValue', newValue)
  emit('change', newValue)
}
</script>
