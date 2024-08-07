<template>
  <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
    Switch Theme
  </AmButtonOption>
  <div>
    <AmForm ref="form" :model="ruleForm" :rules="rules" @submit.prevent>
      <AmDropdown placement="bottom-start" trigger="click">
        <AmButtonOption icon-start="dots" />
        <template #dropdown>
          <AmDropdownMenu>
            <!-- TODO: Redesign - Internationalization -->
            <template>
              <AmDropdownItem icon="list-view"> Table view </AmDropdownItem>
              <AmDropdownItem icon="grid-view"> Grid view </AmDropdownItem>
            </template>

            <AmDropdownItem
              icon="table"
              command="openEditTableDialog"
              class="amd-page-toolbar__tools-mobile-and-tablet__edit-table"
            >
              Edit Table
            </AmDropdownItem>
            <AmDropdownItem divided icon="settings">Settings</AmDropdownItem>
            <AmDropdownItem
              icon="export"
              command="openExportDialog"
            >
              Export
            </AmDropdownItem>
            <slot name="toolsMobile" />
          </AmDropdownMenu>
        </template>
      </AmDropdown>
      <AmFormItem label="Input" prop="input">
        <AmInput v-model="ruleForm.input" style="width: 240px" />
      </AmFormItem>
      <br />
      <AmFormItem label="Phone" prop="phone">
        <AmPhoneInput v-model="ruleForm.phone" />
      </AmFormItem>
      <br />
      <AmButtonAction @click="submitForm()">Submit</AmButtonAction>
    </AmForm>
    <br />
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import AmFormItem from './components/form/AmFormItem.vue'
import AmButtonAction from './components/button/AmButtonAction.vue'

const theme = ref<'light' | 'dark'>('light')

const ruleForm = ref({
  input: '',
  select: '',
  textarea: '',
  datepicker: '',
  phone: ''
})

const form = ref()

const rules = ref({
  input: [
    { required: true, message: 'Please input', trigger: 'submit' },
    { min: 3, max: 5, message: 'Length should be 3 to 5', trigger: 'submit' }
  ],
  select: [
    {
      required: true,
      message: 'Please select ',
      trigger: 'submit'
    }
  ]
})

const options = [
  {
    value: 'Option1',
    label: 'Option1'
  },
  {
    value: 'Option2',
    label: 'Option2'
  },
  {
    value: 'Option3',
    label: 'Option3'
  },
  {
    value: 'Option4',
    label: 'Option4'
  },
  {
    value: 'Option5',
    label: 'Option5'
  }
]

const submitForm = async () => {
  if (!form.value) return

  await form.value.validate((valid, fields) => {
    if (valid) {
      console.log('submit!')
    } else {
      console.log('error submit!', fields)
    }
  })
}

watch(
  () => theme.value,
  () => {
    toggleTheme()
  }
)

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
</style>

<style>
body.am-theme-dark {
  background-color: #161e27;
}
</style>
