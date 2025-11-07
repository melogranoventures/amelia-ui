<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <br />
    <div class="am-flex am-gap-24 am-flex-direction-column">
      <AmFormItem label="Test" show-translate>
        <AmInput type="text" />
      </AmFormItem>
      <AmIcon name="radio-circle" type="line" color="red" />
      <AmAlert type="info" title="Info" description="This is an info alert" />
      <AmAlert type="success" title="Success" description="This is an success alert" />
      <AmAlert type="warning" title="Warning" description="This is an warning alert" />
      <AmAlert type="error" title="Error" description="This is an error alert" />
      <AmAlert type="neutral" title="Neutral" description="This is an neutral alert" />
      <AmButtonAction @click="AmMessage({ message: 'This is an info message' })">
        Info
      </AmButtonAction>
      <AmButtonAction
        @click="AmMessage({ type: 'success', message: 'This is an success message' })"
      >
        Success
      </AmButtonAction>
      <AmButtonAction
        @click="AmMessage({ type: 'warning', message: 'This is an warning message' })"
      >
        Warning
      </AmButtonAction>
      <AmButtonAction @click="AmMessage({ type: 'error', message: 'This is an error message' })">
        Error
      </AmButtonAction>
      <AmSearch variant="filled" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, onBeforeMount } from 'vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'
import AmMessage from '@/plugins/amMessage'

const dateRange = ref<[Date, Date] | null>(null)
const buttonRef = ref()
const phone = ref('')
const money = ref()
const editor = ref('')
const isDrawerVisible = ref(false)
const segmented = ref('Option 1')
const defaultCountry = ref(null)
const color = ref('#ff0000')

const isDark = ref(true)

const changeDefaultCountry = () => {
  defaultCountry.value = 'US'
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  nextTick(() => {
    if (isDark.value) {
      globalThis.document?.body.classList.add('am-theme-dark')
    } else {
      globalThis.document?.body.classList.remove('am-theme-dark')
    }
  })
}

onBeforeMount(() => {
  if (isDark.value) {
    globalThis.document?.body.classList.add('am-theme-dark')
  } else {
    globalThis.document?.body.classList.remove('am-theme-dark')
  }
})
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
