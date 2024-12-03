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
        v-if="option.children"
        class="am-multi-select__parent am-multi-select__item"
        @click.stop="onParentClick(option)"
      >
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

        <div class="regular-14">{{ option.label }}</div>

        <AmCheckbox
          class="am-ml-auto"
          :indeterminate="isOptionIndeterminate(option)"
          :model-value="isOptionSelected(option)"
        />
      </div>

      <AmOption
        v-else
        :key="option.value"
        class="am-multi-select__children__items__child am-multi-select__item"
        :value="option.value"
        :label="option.label"
      >
        <span class="am-text-cut">{{ option.label }}</span>
        <AmCheckbox :model-value="isOptionSelected(option)" />
      </AmOption>

      <!-- Children -->
      <div
        v-if="option.children"
        class="am-multi-select__children"
        :class="{ collapsed: collapsedParents.includes(option.value) }"
      >
        <div
          class="am-multi-select__children__items"
        >
          <AmOption
            v-for="child in option.children"
            :key="child.value"
            class="am-multi-select__children__items__child am-multi-select__item"
            :value="child.value"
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
  modelValue: (string | number)[]
  options: Option[]
  clearable?: boolean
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

<style lang="scss">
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

    &__items {
      overflow: hidden;

      &__child {
        justify-content: space-between;
      }
    }
  }

  .el-tag.el-tag--info {
    background-color: var(--theme-main-danube-o20);
    color: var(--map-base-yankees-text-0);
  }

  .el-tag .el-icon {
    color: var(--map-base-yankees-text-0);

    &:hover {
      background-color: transparent;
    }
  }
}
</style>
