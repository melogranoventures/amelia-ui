<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <br />
    <div class="am-flex am-gap-24 am-flex-direction-column">
      <AmButtonAction priority="primary" type="border" icon-start="location" icon-start-type="line"
        >Test</AmButtonAction
      >
      <AmFormItem ref="dateFormItemRef" :prop="'dateRange'" required>
        <AmDatePicker
          v-model="dateRange"
          type="daterange"
          value-format="YYYY-MM-DD"
          clearable
          start-placeholder="Start Date"
          end-placeholder="End Date"
        />
      </AmFormItem>
      <AmButtonAction priority="primary" icon-start="service" icon-start-type="fill"
        >Add</AmButtonAction
      >
      <AmButtonAction priority="primary" icon-start="service">Add</AmButtonAction>
      <AmButtonAction priority="primary" icon-start="service" icon-start-type="outline">Add</AmButtonAction>
      <AmIcon name="arrow-down-up" category="arrows" type="fill" color="red" />
      <AmIcon name="arrow-down-up" category="arrows" type="line" color="red" />
      <AmIcon name="arrow-down-up" category="arrows" type="outline" color="red" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, onBeforeMount } from 'vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'

const dateRange = ref<[Date, Date] | null>(null)
const buttonRef = ref()
const phone = ref('')
const money = ref()
const editor = ref('')
const isDrawerVisible = ref(false)
const segmented = ref('Option 1')
const defaultCountry = ref(null)
const color = ref('#ff0000')

const isDark = ref(true)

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
</style>

<style>
body.am-theme-dark {
  background-color: var(--theme-ground-level-2-foreground);
}
</style>
