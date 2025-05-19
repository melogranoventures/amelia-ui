<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <div class="am-flex am-flex-direction-column am-gap-24">
      <AmInputColor v-model="color" mode="picker" />
      <AmInputColor v-model="color" mode="popover" />
      <AmButtonAction priority="primary">Ok</AmButtonAction>
      <AmButtonAction priority="secondary">Cancel</AmButtonAction>
      <AmInput v-model="color" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'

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

const color = ref('#000000')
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
