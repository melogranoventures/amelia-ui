<template>
  <AmButtonOption class="theme-switch" active size="l" type="border" @click="toggleTheme">
    Switch Theme
  </AmButtonOption>
  <div :class="{ 'am-theme-dark': isDark }">
    <AmLogo orientation="logo-only" />
    <div v-if="active === 'buttons'">
      <AmBadge>Badge</AmBadge>
      <h2>Buttons</h2>
      <AmIcon name="cart" size="d" color="#dd3333" />
      <AmIcon name="instagram" category="online-channels" />
      <AmIcon name="stripe" category="payment-methods" />
      <div class="buttons">
        <div class="buttons__group">
          <AmButtonAction icon-start="home" size="d">Button</AmButtonAction>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AmButtonOption from '@/components/button/AmButtonOption.vue'
import AmIcon from '@/components/icon/AmIcon.vue'
import type AmLogo from './components/logo/AmLogo.vue'

const isDark = ref(false)
const active = ref('buttons')

// Toggle theme class on the body or html element
function toggleTheme() {
  isDark.value = !isDark.value
}
</script>

<style scoped lang="scss">
.buttons {
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__group {
    display: flex;
    gap: 16px;
    align-items: center;
  }
}

.theme-switch {
  position: fixed;
  bottom: 32px;
  right: 32px;
}
</style>
