<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <br />
    <div class="am-flex am-gap-24 am-flex-direction-column">
      <div class="am-flex am-gap-24"></div>
      <div class="am-flex am-gap-24">
        <AmButtonAction @click="isDrawerVisible = true">Open Drawer</AmButtonAction>
      </div>
      <AmDrawer v-model="isDrawerVisible" title="Drawer">
        <div>
          <p>Drawer</p>
        </div>
      </AmDrawer>
      <AmPhoneInput v-model="phone" />
      <AmSegmented v-model="segmented" :options="['Option 1', 'Option 2', 'Option 3']" />
      <AmSegmented
        v-model="segmented"
        :full-width="false"
        :options="['Option 1', 'Option 2', 'Option 3']"
      />
      <div>
        <AmSegmented
          v-model="segmented"
          :full-width="false"
          :options="['Option 1', 'Option 2', 'Option 3']"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, onBeforeMount } from 'vue'

const buttonRef = ref()
const phone = ref('')
const editor = ref('')
const isDrawerVisible = ref(false)
const segmented = ref('Option 1')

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
