<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>
    <br />
    <!-- Icon Grid: 5 columns -->
    <div class="customize-icon-grid am-flex am-flex-direction-column">
      <AmFormItem label="Test">
        <AmPhoneInput v-model="phone" default-country="rs" />
      </AmFormItem>
      {{ phone }}
      <AmIcon category="flags" name="pse" />

      <!-- Filter Component Test -->
      <AmFormItem label="Filter Test">
        <AmFilter
          v-model="selectedFilter"
          placeholder="Select options"
          :options="filterOptions"
          :clearable="true"
          :searchable="true"
        />
      </AmFormItem>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, onBeforeMount } from 'vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'
import AmMessage from '@/plugins/amMessage'
import AmPhoneInput from '@/components/phone/AmPhoneInput.vue'
import AmFilter from '@/components/filter/AmFilter.vue'

const dateRange = ref<[Date, Date] | null>(null)
const buttonRef = ref()
const phone = ref('')
const money = ref()
const editor = ref('')
const isDrawerVisible = ref(false)
const segmented = ref('Option 1')
const defaultCountry = ref(null)
const color = ref('#ff0000')
const selectedFilter = ref([])

const isDark = ref(true)

const filterOptions = ref([
  { value: 1, label: 'Marketing', subtitle: 'Promotional campaigns' },
  { value: 2, label: 'Sales', subtitle: 'Sales department' },
  { value: 3, label: 'Engineering', subtitle: 'Technical team' },
  { value: 4, label: 'Design', subtitle: 'Creative team' },
  { value: 5, label: 'Customer Support', subtitle: 'Help desk' },
  { value: 6, label: 'Human Resources', subtitle: 'HR department' },
  { value: 7, label: 'Finance', subtitle: 'Financial operations' },
  { value: 8, label: 'Operations', subtitle: 'Business operations' },
  { value: 9, label: 'Product Management', subtitle: 'Product strategy' },
  { value: 10, label: 'Legal', subtitle: 'Legal compliance' }
])

const notify = () => {
  AmMessage({
    message: 'Notification'
  })
}

const changeDefaultCountry = () => {
  defaultCountry.value = 'US'
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  nextTick(() => {
    if (isDark.value) {
      globalThis.document?.body.classList.add('am-theme-dark')
    } else {
      globalThis.document?.body.classList.remove('am-theme-dark')
    }
  })
}

onBeforeMount(() => {
  if (isDark.value) {
    globalThis.document?.body.classList.add('am-theme-dark')
  } else {
    globalThis.document?.body.classList.remove('am-theme-dark')
  }
})
</script>

<style lang="scss">
.theme-switch {
  position: fixed;
  bottom: 32px;
  right: 32px;
}

.customize-icon-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}
</style>

<style>
body.am-theme-dark {
  background-color: var(--theme-ground-level-2-foreground);
}
</style>
