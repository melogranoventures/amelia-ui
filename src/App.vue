<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <br />
    <div class="am-flex am-flex-direction-column am-gap-24">
      <AmDialog v-model="isDialogOpen">
        <AmSelect v-model="selectedCountry">
          <AmOption v-for="country in countries" :key="country.code" :value="country.code" />
        </AmSelect>
        <AmPhoneInput v-model="phone" />
      </AmDialog>

      <AmButtonAction v-model="isDialogOpen" @click="isDialogOpen = true"
        >Open Dialog</AmButtonAction
      >
      <AmSelect v-model="selectedCountry">
        <AmOption v-for="country in countries" :key="country.code" :value="country.code" />
      </AmSelect>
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
