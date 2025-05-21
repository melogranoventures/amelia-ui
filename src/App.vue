<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <br>
    <div class="am-flex am-flex-direction-column am-gap-24">
      <AmFormItem label="Services" prop="services">
        <AmMultipleSelect
          v-model="multiSelectValue"
          :options="multiSelectOptions"
          filterable
          collapse-tags
          collapse-tags-tooltip
          default-tag="All Services"
        />
      </AmFormItem>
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

const multiSelectValue = ref([])
const multiSelectOptions = ref([
  {
    label: 'Option 1',
    value: 1
  },
  {
    label: 'Option 2',
    value: 2
  },
  {
    label: 'Option 3',
    value: 3
  }
])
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
