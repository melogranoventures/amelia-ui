<template>
  <div>
    <!-- Options -->
    <template v-if="!loading">
      <div
        v-for="(option, index) in filteredOptions"
        :key="index"
        class="am-filter-options"
        :class="{ 'am-filter-options--parent': option.children }"
      >
        <!-- Item Or Parent -->
        <div
          class="am-filter-item"
          :class="{
            'am-filter-item--parent': option.children,
            'is-selected': isOptionSelected(option) && !option.children
          }"
          @click="onSelect(option)"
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
              @click.stop="toggleCategory(option.value)"
            />
            <AmAvatar
              v-if="option.thumbPath !== undefined"
              :src="option.thumbPath"
              class="am-mr-16"
            />
            <AmIcon
              v-if="option.icon"
              :name="option.icon"
              :category="option.iconCategory || 'global'"
              :color="option.iconColor"
              :type="option.iconType"
              outer-size="20px"
            />
            <div>
              {{ option.label }}
              <div v-if="option.subtitle" class="am-filter-item-subtitle">
                {{ option.subtitle }}
              </div>
            </div>
          </div>
          <AmCheckbox
            v-if="Array.isArray(props.selectedItems)"
            :indeterminate="isOptionIndeterminate(option)"
            :model-value="isOptionSelected(option)"
            :aria-label="option.label"
            @click.stop
            @change="onSelect(option)"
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
              :class="{ 'is-selected': isOptionSelected(child) }"
              @click="onSelect(child)"
            >
              {{ child.label }}
              <AmCheckbox
                :model-value="isOptionSelected(child)"
                :aria-label="child.label"
                @click.stop
                @change="onSelect(child)"
              />
            </div>
          </div>
        </div>
        <!-- Children -->
      </div>
    </template>
    <!-- /Options -->

    <!-- Skeleton -->
    <AmSkeleton v-if="loading">
      <template #template>
        <div v-for="n in 10" :key="n" class="am-filter-options--parent am-py-8">
          <AmSkeletonItem style="height: 20px" />
        </div>
      </template>
    </AmSkeleton>
    <!-- /Skeleton -->

    <!-- Empty State -->
    <div v-if="!filteredOptions.length && !loading" class="am-p-16">
      <template v-if="filterText">
        <div class="medium-14 am-mb-8 text-align-center">
          {{ `${t('red_no_results_found_for')} "${filterText}"` }}
        </div>
        <div class="regular-12 text-align-center">
          {{ t('red_try_adjusting_search') }}
        </div>
      </template>
      <div v-else class="medium-14 text-align-center">
        {{ t('red_no_results_found_empty') }}
      </div>
    </div>
    <!-- /Empty State -->
  </div>
</template>

<script setup lang="ts">
import type { IconCategory } from '@/types/icon-types'
import AmCheckbox from '@/components/checkbox/AmCheckbox.vue'
import { computed, inject, ref } from 'vue'
import AmButtonOption from '@/components/button/AmButtonOption.vue'
import AmAvatar from '@/components/avatar/AmAvatar.vue'

interface Option {
  value: string | number
  label: string
  icon?: string
  iconColor?: string
  iconType?: string
  iconCategory?: IconCategory
  thumbPath?: string
  children?: Option[]
  subtitle?: string
}

interface Props {
  options?: Array<Option>
  selectedItems: (number | string)[] | number | string | null
  filterText: string
  loading: boolean
}

const t = inject('$t', (key: string) => key)

const props = defineProps<Props>()

const emit = defineEmits(['select'])

const collapsedCategories = ref([])

const matchesFilter = (option: Option, filterText: string) => {
  const filter = filterText.toLowerCase().trim()
  const words = filter.split(/\s+/)

  const label = option.label.toLowerCase()
  const subtitle = option.subtitle?.toLowerCase() ?? ''

  return words.every((word) => label.includes(word) || subtitle.includes(word))
}

const filteredOptions = computed(() => {
  const optionsToFilter = JSON.parse(JSON.stringify(props.options))
  if (!props.filterText) return optionsToFilter

  return optionsToFilter.filter((option: Option) => {
    const parentMatches = matchesFilter(option, props.filterText)

    if (option.children && !parentMatches) {
      const matchingChildren = (option.children = option.children.filter((child) =>
        matchesFilter(child, props.filterText)
      ))

      option.children = matchingChildren
      return matchingChildren.length > 0
    }

    return parentMatches
  })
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
  if (Array.isArray(props.selectedItems)) {
    if (option.children) {
      return option.children.every((child) =>
        (props.selectedItems as (string | number)[]).includes(child.value)
      )
    }

    return props.selectedItems.includes(option.value)
  }

  return props.selectedItems === option.value
}

const isOptionIndeterminate = (option: Option) => {
  if (!Array.isArray(props.selectedItems)) {
    return false
  }

  if (option.children) {
    return (
      !option.children.every((child) =>
        (props.selectedItems as (string | number)[]).includes(child.value)
      ) &&
      option.children.some((child) =>
        (props.selectedItems as (string | number)[]).includes(child.value)
      )
    )
  }

  return false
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
  padding: 15px 16px;
  cursor: pointer;
  margin: 0px -16px;
  color: var(--theme-main-text-0);
  font-size: 16px;
  line-height: 22px;
  font-weight: 400;
  gap: 8px;
  word-break: break-word;

  // Tablet & Up
  @include tablet-and-up {
    margin: 0;
    font-size: 14px;
    line-height: 20px;
    padding: 8px 16px;
  }

  // Parent
  &--parent {
    margin: 0;
    padding: 6px 8px 6px 0;
    border-radius: 4px;

    // RTL
    @include rtl {
      padding: 6px 0 6px 8px;
    }
  }

  // Collapse Button
  &__collapse-button {
    // Icon
    .am-icon {
      @include transition();
    }

    // Collapsed
    &.collapsed .am-icon {
      rotate: -90deg;

      // RTL
      @include rtl {
        rotate: 90deg;
      }
    }
  }

  // Children
  &__children {
    // Wrapper
    &__wrapper {
      display: grid;
      grid-template-rows: 1fr;
      transition: grid-template-rows 200ms;
      @include flipProperty('border-left', 'border-right', 1px solid var(--theme-divider));
      @include flipProperty('padding-left', 'padding-right', 8px);
      @include flipProperty('margin-left', 'margin-right', 8px);

      // Collapsed
      &.collapsed {
        grid-template-rows: 0fr;
      }

      // Item
      .am-filter-item {
        margin: 0;
        padding: 9px 8px;
        border-radius: 4px;
        line-height: 22px;
        word-break: break-word;

        // Tablet & Up
        @include tablet-and-up {
          padding: 7px 8px;
        }
      }
    }

    // Items
    &__items {
      overflow: hidden;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
  }

  // Hover
  &:not(.am-filter-item--parent):hover {
    background: var(--theme-hover);
  }

  // Selected
  &.is-selected {
    background: var(--theme-main-brand-o5);
    color: var(--map-brand-primary-symbol-0);
  }

  // Checkbox
  .el-checkbox {
    height: 20px;
    min-height: 20px;
  }

  &-subtitle {
    color: var(--map-base-yankees-text--1);
    font-size: 14px;
    @include tablet-and-up {
      font-size: 12px;
    }
  }
}
</style>
