<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <br />
    <div class="am-flex am-flex-direction-column am-gap-24">
      <AmDatePicker v-model="date" type="daterange" value-format="YYYY-MM-DD" />
      <AmDatePicker v-model="date2" value-format="YYYY-MM-DD" />
      <ElDatePicker v-model="date" type="daterange" value-format="YYYY-MM-DD" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ElDatePicker } from 'element-plus'
import { nextTick, ref } from 'vue'

const isDialogOpen = ref(false)
const phone = ref('')
const selectedCountry = ref('')
const countries = ref([
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'United Kingdom' }
])
const color = ref('#dd3333')
const editor = ref('')
const popperBackground = ref('level-1-foreground')
const isChecked = ref(false)
const date = ref('')
const date2 = ref('')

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
  background-color: var(--theme-ground-level-2-foreground);
}
</style>
