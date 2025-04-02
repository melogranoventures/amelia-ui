<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <!-- Resource Services Example -->
    <div style="max-width: 600px; margin: 20px">
      <AmFormItem label="Services">
        <AmMultipleSelect
          v-model="selectedServices"
          filterable
          collapse-tags
          collapse-tags-tooltip
          remote
          remote-show-suffix
          value-key="value"
          :remote-method="handleSearch"
          @update:model-value="(ids) => updateEntities('service', ids)"
        >
          <AmMultipleSelectOption
            v-for="option in filteredCategories"
            :key="option.value"
            :model-value="selectedServices"
            :option="option"
          />
        </AmMultipleSelect>
      </AmFormItem>

      <div style="margin-top: 20px">
        <p>Selected Services: {{ selectedServices }}</p>
        <p>Entities: {{ entities }}</p>
        <p>Filtered Categories: {{ filteredCategories }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'
import AmMultipleSelect from '@/components/select/AmMultipleSelect.vue'
import AmMultipleSelectOption from '@/components/select/AmMultipleSelectOption.vue'
import AmButtonOption from '@/components/button/AmButtonOption.vue'
import AmFormItem from '@/components/form/AmFormItem.vue'

// Dummy categories and services data
const allCategories = ref([
  {
    id: 1,
    value: 1,
    label: 'Hair Care',
    children: [
      { label: 'Signature Haircut', value: 1 },
      { label: 'Luxe Hair Coloring', value: 2 },
      { label: 'Deep Conditioning Treatment', value: 3 }
    ]
  },
  {
    id: 2,
    value: 2,
    label: 'Skin Care',
    children: [
      { label: 'Radiant Glow Facial', value: 4 },
      { label: 'Anti-Aging Rejuvenation', value: 5 },
      { label: 'Acne Solution Therapy', value: 6 }
    ]
  },
  {
    id: 3,
    value: 3,
    label: 'Group Beauty Workshops',
    children: [{ label: 'Beauty and Makeup Masterclass', value: 7 }]
  },
  {
    id: 4,
    value: 4,
    label: 'Recurring Beauty Treatments',
    children: [{ label: 'Monthly Skin Vitality Program', value: 8 }]
  }
])

const entities = ref<Array<{ entityId: number; entityType: 'service' | 'location' | 'employee' }>>(
  []
)
const filteredCategories = ref(allCategories.value)
const selectedServices = ref<number[]>([])

const getEntityIds = (entityType: 'service' | 'location' | 'employee') => {
  return entities.value.filter((e) => e.entityType === entityType).map((e) => e.entityId)
}

const updateEntities = (entityType: 'service' | 'location' | 'employee', ids: number[]) => {
  console.log('updateEntities', entityType, ids)
  entities.value = [
    ...entities.value.filter((e) => e.entityType !== entityType),
    ...ids.map((id) => ({ entityId: id, entityType: entityType }))
  ]
  if (entityType === 'service') {
    selectedServices.value = ids
  }
}

const handleSearch = (query: string) => {
  if (query) {
    filteredCategories.value = allCategories.value
      .map((category) => ({
        ...category,
        children: category.children.filter((service) =>
          service.label.toLowerCase().includes(query.toLowerCase().trim())
        )
      }))
      .filter((category) => category.children.length > 0)
  } else {
    filteredCategories.value = allCategories.value
  }
}

const isDark = ref(false)

const toggleTheme = () => {
  isDark.value = !isDark.value
  nextTick(() => {
    if (isDark.value) {
      document.body.classList.add('am-theme-dark')
    } else {
      document.body.classList.remove('am-theme-dark')
    }
  })
}
</script>

<style lang="scss">
.theme-switch {
  position: fixed;
  bottom: 32px;
  right: 32px;
}
</style>

<style>
body.am-theme-dark {
  background-color: #161e27;
}
</style>
