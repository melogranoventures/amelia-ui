<template>
  <AmButtonOption class="theme-switch" active size="l" type="border" @click="toggleTheme">
    Switch Theme
  </AmButtonOption>
  <div>
    <AmPagination
      v-model:current-page="currentPage2"
      :background="false"
      :disabled="false"
      :total="1000"
    />
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'
import AmButtonOption from '@/components/button/AmButtonOption.vue'

const currentPage2 = ref(1)
const background = ref(false)
const disabled = ref(false)

const handleSizeChange = (val: number) => {
  console.log(`${val} items per page`)
}
const handleCurrentChange = (val: number) => {
  console.log(`current page: ${val}`)
}

const isDark = ref(false)

// Toggle theme class on the body or html element
function toggleTheme() {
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

<style scoped lang="scss">
.theme-switch {
  position: fixed;
  bottom: 32px;
  right: 32px;
}

.am-theme-dark {
  background-color: #161e27;
}
</style>

<style>
body.am-theme-dark {
  background-color: #161e27;
}
</style>
