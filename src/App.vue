<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <AmFormItem label="Date">
      <AmDatePicker v-model="date" />
    </AmFormItem>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'
import AmDatePicker from './components/datepicker/AmDatePicker.vue'

const isDark = ref(false)

const date = ref('2025-01-28')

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
