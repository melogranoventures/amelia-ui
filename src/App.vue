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
    <div class="customize-icon-grid am-flex am-flex-direction-column">
    </div>

    <div style="width: 350px">
      <AmForm :model="formModel" :rules="formRules">
        <AmInputNumber v-model="formModel.number" />
        <AmFormItem
          prop="phone"
          label="translate"
          :show-translate=true
          :show-info="true"
          :info-text="'This is info text for the input field.'"
          label-background="var(--theme-ground-level-1-foreground)"
        >
          <AmInput v-model="formModel.phone" />
        </AmFormItem>
      </AmForm>
      <AmButtonAction @click="toggleRuleRequired">Toggle Rule Required</AmButtonAction>
      <AmFormItem label="Select Country">
        <AmSelect v-model="defaultCountry">
          <AmOption
            v-for="country in countries"
            :key="country.code"
            :label="country.name"
            :value="country.code"
          />
        </AmSelect>
      </AmFormItem>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, onBeforeMount } from 'vue'

const defaultCountry = ref(null)
const isRuleRequired = ref(true)
const isRtl = ref(false)
const formModel = ref({
  phone: '',
  number: -50
})
const formRules = ref({
  phone: [{ required: isRuleRequired, message: 'Please input phone number' }]
})
const isDark = ref(true)

const toggleRuleRequired = () => {
  isRuleRequired.value = !isRuleRequired.value
}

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
