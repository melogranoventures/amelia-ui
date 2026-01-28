<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>
    <br />
    <!-- Icon Grid: 5 columns -->
    <div class="customize-icon-grid am-flex am-flex-direction-column">
      <AmTabs>
        <AmTabPane label="Tab 1">
          <div>Tab 1</div>
        </AmTabPane>
        <AmTabPane label="Tab 2">
          <div>Tab 2</div>
        </AmTabPane>
      </AmTabs>
    </div>

    aaaa
    <AmIcon name="arrow-link-left-up" category="arrows" color="red" />
    <AmIcon name="arrow-link-right-up" category="arrows" color="red" />

    <AmIcon name="arrow-link-left-up" type="fill" category="arrows" color="red" />
    <AmIcon name="arrow-link-right-up" type="fill" category="arrows" color="red" />

    <AmIcon name="arrow-link-left-up" type="outline" category="arrows" color="red" />
    <AmIcon name="arrow-link-right-up" type="outline" category="arrows" color="red" />

    <div style="width: 350px">
      <AmForm :model="formModel" :rules="formRules">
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
            v-for="country in contries"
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
import AmButtonAction from '@/components/button/AmButtonAction.vue'
import AmMessage from '@/plugins/amMessage'
import AmPhoneInput from '@/components/phone/AmPhoneInput.vue'
import AmInput from '@/components/input/AmInput.vue'
import AmFormItem from '@/components/form/AmFormItem.vue'
import AmSelect from '@/components/select/AmSelect.vue'
import AmOption from '@/components/select/AmOption.vue'


const dateRange = ref<[Date, Date] | null>(null)
const buttonRef = ref()
const phone = ref('')
const money = ref()
const editor = ref('')
const isDrawerVisible = ref(false)
const segmented = ref('Option 1')
const defaultCountry = ref(null)
const color = ref('#ff0000')
const isRuleRequired = ref(true)
const formModel = ref({
  phone: ''
})
const formRules = ref({
  phone: [{ required: isRuleRequired, message: 'Please input phone number' }]
})
const isDark = ref(true)

const toggleRuleRequired = () => {
  isRuleRequired.value = !isRuleRequired.value
}

const contries = [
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
