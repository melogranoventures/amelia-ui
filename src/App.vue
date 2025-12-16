<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>
    <br />
    <!-- Icon Grid: 5 columns -->
    <div class="customize-icon-grid am-flex am-flex-direction-column">
      <AmButtonAction @click="notify">Show Notification</AmButtonAction>
      <AmIcon name="background-1" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="background-2" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="button" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="calendar" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="cards" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="code" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="color" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="dropdown" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="font" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="footer" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="header" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="inputs-1" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="inputs-2" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="language" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="layout" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="modal" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="options" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="package" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="rating" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="sbs" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="scroll" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="sidebar" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="state" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="steps" category="customize" color="var(--map-base-danube-symbol-2)" />
      <AmIcon name="text" category="customize" color="var(--map-base-danube-symbol-2)" />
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
