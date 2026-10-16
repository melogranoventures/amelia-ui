<template>
  <div>
    <AmButtonOption class="theme-switch" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>
    <AmButtonOption class="rtl-switch" type="border" @click="toggleRtl">
      {{ isRtl ? 'Switch to LTR' : 'Switch to RTL' }}
    </AmButtonOption>
    <br />
    <!-- Icon Grid: 5 columns -->
    <div class="customize-icon-grid am-flex am-flex-direction-column"></div>

    <div style="width: 350px">
      <div class="am-flex am-flex-direction-column am-p-16"
        :style="{ backgroundColor: 'var(--theme-main-danube-o5-solid)' }">
        <AmFormItem label="Phone">
          <AmPhoneInput v-model="phoneNumber" :default-country="defaultCountry" />
        </AmFormItem>
      </div>
    </div>

    <AmDatePicker v-model="datePickerValue" class="amd-date-filter" type="daterange" format="MMM D, YYYY"
      value-format="YYYY-MM-DD"></AmDatePicker>

    <AmAvatarUpload image-src="https://placehold.co/600x400" size="l" @delete="handleDelete" @replace="handleReplace" />

    <div class="am-flex am-flex-wrap-wrap am-gap-8 am-mt-48" style="width: 350px">
      <AmButtonQuickLink foldable>Quick Lin fdafdsafdas fdsafdsafdsak</AmButtonQuickLink>
      <AmButtonQuickLink foldable>jkfhdajfda fdaksjfdlajfdjas fdsafdafdsafdsa fdsafdsa fdafdasfdsafdasfdas
      </AmButtonQuickLink>
    </div>

    <AmIcon name="divi" category="integrations-keep-colors" size="xl" />
    <AmIcon name="elementor" category="integrations-keep-colors" size="xl" />
    <AmIcon name="gutenberg" category="integrations-keep-colors" size="xl" />
    <AmIcon name="mobile" type="fill" color="blue" />
    <AmIcon name="mobile" type="outline" color="blue" />
    <AmIcon name="mobile" type="line" color="blue" />
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, onBeforeMount } from 'vue'
import AmDatePicker from '@/components/datepicker/AmDatePicker.vue'
import AmAvatarUpload from './components/avatar-upload/AmAvatarUpload.vue'
import AmIcon from './components/icon/AmIcon.vue'

const defaultCountry = ref('DE')
const phoneNumber = ref<string | null>(null)
const isRtl = ref(false)
const isDark = ref(true)

const datePickerValue = ref<[string, string] | null>(null)

const toggleRtl = () => {
  if (globalThis.document?.documentElement.getAttribute('dir') === 'rtl') {
    globalThis.document?.documentElement.setAttribute('dir', 'ltr')
    isRtl.value = false
  } else {
    globalThis.document?.documentElement.setAttribute('dir', 'rtl')
    isRtl.value = true
  }
}
const countries = [
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'FR', name: 'France' },
  { code: 'DE', name: 'Germany' }
]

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

const handleDelete = () => {
  console.log('Avatar deleted')
}

const handleReplace = () => {
  console.log('Avatar replaced')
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

.rtl-switch {
  position: fixed;
  bottom: 32px;
  left: 32px;
}

.customize-icon-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}
</style>

<style>
body.am-theme-dark {
  background-color: var(--theme-ground-level-2-foreground);
}
</style>
