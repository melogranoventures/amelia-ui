<template>
  <div>
    <!-- Search -->
    <AmInput
      v-if="searchable"
      v-model="filterText"
      size="small"
      :iconStart="'search'"
      placeholder="Search"
      class="am-filter-search am-mb-8"
    />
    <!-- /Search -->

    <!-- Options -->
    <div
      v-for="(option, index) in filteredOptions"
      :key="index"
      class="am-filter-options"
      :class="{ 'am-filter-options--parent': option.children }"
    >
      <!-- Item Or Parent -->
      <div
        class="am-filter-item"
        :class="{ 'am-filter-item--parent': option.children }"
        @click="option.children ? undefined : onSelect(option)"
      >
        <div class="am-flex am-align-items-center am-gap-8">
          <AmButtonOption
            v-if="option.children"
            type="ghost"
            icon-start-type="outline"
            icon-start="arrow-down"
            icon-start-category="arrows"
            size="xxs"
            class="am-filter-item__collapse-button"
            :class="{ collapsed: collapsedCategories.includes(option.value) }"
            @click="toggleCategory(option.value)"
          />
          <AmAvatar
            v-if="option.thumbPath !== undefined"
            :src="option.thumbPath"
            class="am-mr-16"
          />
          <AmIcon v-if="option.icon" :name="option.icon" :color="option.iconColor" />
          {{ option.label }}
        </div>
        <AmCheckbox
          :indeterminate="isOptionIndeterminate(option)"
          :model-value="isOptionSelected(option)"
          @change="option.children ? onSelect(option) : undefined"
        />
      </div>
      <!-- /Item Or Parent -->

      <!-- Children -->
      <div
        v-if="option.children"
        class="am-filter-item__children__wrapper"
        :class="{ collapsed: collapsedCategories.includes(option.value) }"
      >
        <div class="am-filter-item__children__items">
          <div
            v-for="(child, index) in option.children"
            :key="index"
            class="am-filter-item"
            @click="onSelect(child)"
          >
            {{ child.label }}
            <AmCheckbox :model-value="isOptionSelected(child)" />
          </div>
        </div>
      </div>
      <!-- Children -->
    </div>
    <!-- /Options -->

    <!-- Empty State -->
    <div v-if="!filteredOptions.length" class="am-p-16">
      <div class="medium-14 am-mb-8 text-align-center text-opacity-80">No results for “xx”</div>
      <div class="regular-12 text-align-center text-opacity-80">
        Try adjusting your search to find what your are looking for.
      </div>
    </div>
    <!-- /Empty State -->
  </div>
</template>

<script setup lang="ts">
import type { IconCategory } from '@/types/icon-types'
import AmCheckbox from '@/components/checkbox/AmCheckbox.vue'
import AmInput from '@/components/input/AmInput.vue'
import { ref, watch } from 'vue'
import AmButtonOption from '@/components/button/AmButtonOption.vue'
import AmAvatar from '@/components/avatar/AmAvatar.vue'

interface Option {
  value: string | number
  label: string
  icon?: string
  iconColor?: string
  iconCategory?: IconCategory
  thumbPath?: string
  children?: Option[]
}

interface Props {
  options?: Array<Option>
  selectedItems: (number | string)[]
  searchable: boolean
}

const props = defineProps<Props>()

const emit = defineEmits(['select'])

const filterText = ref('')
const filteredOptions = ref(props.options)
const collapsedCategories = ref([])

watch(filterText, () => {
  filterOptions(filterText.value)
})

const onSelect = (option: Option) => {
  if (option.children) {
    const indeterminateOption = isOptionIndeterminate(option)

    for (const child of option.children) {
      if (indeterminateOption && isOptionSelected(child)) {
        continue
      }

      emit('select', child.value)
    }

    return
  }

  emit('select', option.value)
}

const isOptionSelected = (option: Option) => {
  if (option.children) {
    return option.children.every((child) => props.selectedItems.includes(child.value))
  }

  return props.selectedItems.includes(option.value)
}

const isOptionIndeterminate = (option: Option) => {
  if (option.children) {
    return (
      !option.children.every((child) => props.selectedItems.includes(child.value)) &&
      option.children.some((child) => props.selectedItems.includes(child.value))
    )
  }

  return false
}

const filterOptions = (filterText: string) => {
  const optionsToFilter = JSON.parse(JSON.stringify(props.options))
  if (!filterText) filteredOptions.value = optionsToFilter

  filteredOptions.value = optionsToFilter.filter((option: Option) => {
    if (option.children) {
      const filteredChildren = option.children.filter((child: Option) =>
        child.label.toLowerCase().includes(filterText.toLowerCase())
      )
      option.children = filteredChildren

      return filteredChildren.length
    }

    return option.label.toLowerCase().includes(filterText.toLowerCase())
  })
}

const toggleCategory = (categoryValue: number | string) => {
  const valueIndex = collapsedCategories.value.findIndex(
    (collapsedCategory) => collapsedCategory === categoryValue
  )

  if (valueIndex === -1) {
    collapsedCategories.value.push(categoryValue)
  } else {
    collapsedCategories.value.splice(valueIndex, 1)
  }
}
</script>

<style lang="scss">
// Search
.am-filter-search {
  // Tablet & Up
  @include tablet-and-up {
    padding: 0 8px;
  }
}

// Options
.am-filter-options {
  // Parent
  &--parent {
    // Tablet & Up
    @include tablet-and-up {
      padding: 0 16px;
    }
  }
}

// Filter Item
.am-filter-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 16px;
  cursor: pointer;
  margin: 0px -16px;
  color: var(--theme-main-text-0);
  font-size: 16px;
  line-height: 36px;
  font-weight: 400;

  // Tablet & Up
  @include tablet-and-up {
    margin: 0;
  }

  // Parent
  &--parent {
    margin: 0;
    padding: 8px 8px 8px 0;
  }

  // Collapse Button
  &__collapse-button {
    transition: 200ms ease;

    // Collapsed
    &.collapsed {
      rotate: -90deg;
    }
  }

  // Children
  &__children {
    // Wrapper
    &__wrapper {
      border-left: 1px solid var(--theme-divider);
      padding-left: 8px;
      margin-left: 8px;
      display: grid;
      grid-template-rows: 1fr;
      transition: grid-template-rows 200ms;

      // Collapsed
      &.collapsed {
        grid-template-rows: 0fr;
      }

      // Item
      .am-filter-item {
        margin: 0;
        padding: 8px;
        border-radius: 4px;
      }
    }

    // Items
    &__items {
      overflow: hidden;
    }
  }

  // Hover
  &:not(.am-filter-item--parent):hover {
    background: var(--theme-hover);
  }
}
</style>
