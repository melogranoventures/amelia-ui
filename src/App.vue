<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <br />
    <div class="am-flex am-flex-direction-column am-gap-24">
      <AmColorPicker v-model="color" :value-on-clear="'#0000FF'" />
      <AmCheckbox
        v-model="isChecked"
        label="Checkbox"
        description="Lorem ipsum dolor sit amet"
        tooltip="Lorem ipsum dolor sit amet"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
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

const isChecked = ref(false)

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
