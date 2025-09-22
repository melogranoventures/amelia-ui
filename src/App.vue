<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <br />
    <div class="am-flex am-gap-24 am-flex-direction-column">
      <div class="am-flex am-gap-24"></div>
      <div class="am-flex am-gap-24">
        <AmButtonAction @click="changeDefaultCountry">Change Default Country</AmButtonAction>
      </div>
      <AmDrawer v-model="isDrawerVisible" title="Drawer">
        <div>
          <p>Drawer</p>
        </div>
      </AmDrawer>
      {{ phone }}
      AAA
      <AmIcon name="google" category="integrations" color="white" />
      <AmIcon name="mailchimp" category="integrations-keep-colors" />
      <AmProgress :percentage="50" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, onBeforeMount } from 'vue'
import AmIcon from '@/components/icon/AmIcon.vue'

const buttonRef = ref()
const phone = ref('')
const editor = ref('')
const isDrawerVisible = ref(false)
const segmented = ref('Option 1')
const defaultCountry = ref(null)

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
