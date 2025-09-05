<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <br />
    <div class="am-flex am-gap-24 am-flex-direction-column">
      <div class="am-flex am-gap-24"></div>
      <div class="am-flex am-gap-24"></div>
      <div class="am-flex am-gap-24">
        <AmButtonAction ref="buttonRef">Click me</AmButtonAction>
        <AmPopover
          trigger="click"
          title="Title"
          content="Top Left prompts info"
          :virtual-ref="buttonRef"
          virtual-triggering
        />
      </div>
      <AmEditor v-model="editor" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, onBeforeMount } from 'vue'

const buttonRef = ref()
const editor = ref('')

const isDark = ref(true)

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
