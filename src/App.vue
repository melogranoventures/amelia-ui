<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>
    <br />
    <!-- Icon Grid: 5 columns -->
    <div class="customize-icon-grid am-flex am-flex-direction-column">
      <AmButtonAction @click="notify">Show Notification</AmButtonAction>
      <AmIcon name="search-crossed" type="fill" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="asterisk" type="fill" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="asterisk-crossed" type="fill" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="search" type="fill" color="var(--map-base-danube-symbol-2)" />
      <AmColorPicker v-model="color" display="circle" />
      <AmColorPicker v-model="color" display="circle" size="l" />
      <AmColorPicker v-model="color" display="input" />
      <AmColorPicker v-model="color" display="input" size="l" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, onBeforeMount } from 'vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'
import AmMessage from '@/plugins/amMessage'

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
