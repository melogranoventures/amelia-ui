<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <br />
    <div class="am-flex am-flex-direction-column am-gap-24">
      <AmColorPicker v-model="color" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ElDatePicker } from 'element-plus'
import { nextTick, ref } from 'vue'

const date = ref('')
const date2 = ref('')
const color = ref(null)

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

const onChangeDate = (date: string[]) => {
  console.log('date', date)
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
  background-color: var(--theme-ground-level-2-foreground);
}
</style>
