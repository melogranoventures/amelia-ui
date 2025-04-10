<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <div class="am-flex am-flex-direction-column am-gap-24">
      <AmRadio
        :value="false"
        title="Shared Pool"
        tooltip="The resource quantity is shared across all selected services, employees, and locations."
        class="amd-manage-resource__form__radio-none"
      >
        Shared Pool: Resource Quantity Is Shared Across All Selections
      </AmRadio>
      <AmSwitch
        v-model="switch1"
        title="Group Booking: Count Resource Per Additional Person"
        tooltip="Enable this option if you want to count resource quantity usage for each additional person added during the booking."
      />
      <AmCheckbox
        v-model="switch3"
        label="Group Booking: Count Resource Per Additional Person"
        tooltip="Enable this option if you want to count resource quantity usage for each additional person added during the booking."
      />
      <ElSwitch
        v-model="switch2"
        title="Group Booking: Count Resource Per Additional Person"
        tooltip="Enable this option if you want to count resource quantity usage for each additional person added during the booking."
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'

const isDark = ref(false)
const switch1 = ref(false)
const switch2 = ref(false)
const switch3 = ref(false)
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
