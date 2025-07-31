<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <br />
    <div class="am-flex am-flex-direction-column am-gap-24">
      <AmEditor v-model="editorContent" />
      {{ editorContent }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'

const editorContent = ref(
  'Dear <strong>%customer_full_name%</strong>,<br><br>The <strong>%service_name%</strong> appointment                      with <strong>%employee_full_name%</strong> at <strong>%location_address%</strong>, scheduled for                     <strong>%appointment_date_time%</strong> is waiting for a confirmation.<br><br>Thank you for                      choosing our company,<br><strong>%company_name%</strong>'
)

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
