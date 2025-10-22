<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <br />
    <div class="am-flex am-gap-24 am-flex-direction-column">
      <div class="am-flex am-gap-24"></div>
      <div class="am-flex am-gap-24">
        <AmButtonAction @click="changeDefaultCountry">Change Default Country</AmButtonAction>
      </div>
      <AmDrawer v-model="isDrawerVisible" title="Drawer">
        <div>
          <p>Drawer</p>
        </div>
      </AmDrawer>
      {{ phone }}
      AAA
      <AmButtonExpanding size="xs" icon-start="video"></AmButtonExpanding>
      <AmIcon name="google" category="integrations" color="white" />
      <AmIcon name="mailchimp" category="integrations-keep-colors" />

      <AmIcon name="qr" category="global" />
      <AmIcon name="cam" category="global" />
      <AmIcon name="torch" category="global" />
      <AmIcon name="torch-on" category="global"/>

      <AmIcon name="qr" category="global" type="line" color="#000"/>
      <AmIcon name="cam" category="global" type="line" color="#000"/>
      <AmIcon name="torch" category="global" type="line" color="#000"/>
      <AmIcon name="torch-on" category="global" type="line" color="#000"/>

      <AmIcon name="qr" category="global" type="outline"/>
      <AmIcon name="cam" category="global" type="outline"/>
      <AmIcon name="torch" category="global" type="outline"/>
      <AmIcon name="torch-on" category="global" type="outline"/>

      <AmProgress :percentage="50" />
      <AmButtonAction> Click me</AmButtonAction>
      <AmInput
        v-model="money"
        label="Money Input"
        type="money"
        :money-options="{
          decimal: '.',
          precision: 2,
          prefix: '',
          suffix: ' USD',
          thousands: ','
        }"
      />
      <AmColorPicker v-model="color" mode="popover" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, onBeforeMount } from 'vue'
import AmIcon from '@/components/icon/AmIcon.vue'
import AmInput from '@/components/input/AmInput.vue'
import AmProgress from '@/components/progress/AmProgress.vue'
import AmDrawer from '@/components/drawer/AmDrawer.vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'
import AmButtonOption from '@/components/button/AmButtonOption.vue'
import AmColorPicker from '@/components/color/AmColorPicker.vue'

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
