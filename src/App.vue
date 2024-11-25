<template>
  <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
    Switch Theme
  </AmButtonOption>

  <AmButtonAction plain @click="resetDialogPosition()">
    Click to reset Dialog position
  </AmButtonAction>
  <AmPhoneInput v-model="phone" />

  <AmButtonAction plain @click="dialogVisible = true"> Click to open the Dialog </AmButtonAction>

  <AmDialog ref="dialogRef" v-model="dialogVisible" title="Tips" width="500">
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <span>This is a message</span>
    <br />
    <AmButtonAction plain @click="resetDialogPosition"> Cancel </AmButtonAction>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="dialogVisible = false"> Confirm </el-button>
      </div>
    </template>
  </AmDialog>

  <AmFormItem label="label2">
    <AmMultipleSelect v-model="value1" clearable :options="filteredCategories" />
  </AmFormItem>

  <AmFormItem label="label">
    <AmSelect v-model="value2" clearable>
      <div v-for="category in categories" :key="category.id">
        <div>{{ category.name }}</div>

        <AmOption
          v-for="service in category.serviceList"
          :key="service.name"
          :value="service.id"
          :label="service.name"
        />
      </div>
    </AmSelect>
  </AmFormItem>

  <br />
  <br />z aaa
  <AmGroupButton>
    <AmTooltip content="Option 1">
      <AmButtonOption>Option 1</AmButtonOption>
    </AmTooltip>
    <AmTooltip content="Option 2">
      <AmButtonOption>Option 2</AmButtonOption>
    </AmTooltip>
    <AmTooltip content="Option 3">
      <AmButtonOption>Option 3</AmButtonOption>
    </AmTooltip>
  </AmGroupButton>
  <br />
  <br />
  <AmGroupButton>
    <AmButtonOption>Option 1</AmButtonOption>
    <AmButtonOption>Option 2</AmButtonOption>
    <AmButtonOption>Option 3</AmButtonOption>
  </AmGroupButton>
  <br />
  <br />
  <AmForm ref="formRef" :model="vas" :rules="rules">
    <AmFormItem label="Input" ref="formItemRef" prop="name" static-label>
      <AmCheckboxGroup v-model="vas.name">
        <AmCheckbox label="Option 1" value="1" />
        <AmCheckbox label="Option 2" value="2" />
      </AmCheckboxGroup>
    </AmFormItem>
    <AmFormItem label="Input" ref="formItemRef" prop="surname">
      <AmInput v-model="vas.surname" />
    </AmFormItem>
  </AmForm>
  <AmButtonAction @click="clearInput">Button</AmButtonAction>
  <br />
  <br />
  <AmInputNumber v-model="num" :min="1" :max="10" input-size="xl" @change="handleChange" />
  <br />
  <br />
  <AmRadioGroup v-model="radio" direction="vertical">
    <AmRadio :value="3" description="This is a support text with description">Option A</AmRadio>
    <AmRadio :value="6">Option B</AmRadio>
    <AmRadio :value="9">Option C</AmRadio>
  </AmRadioGroup>

  <AmCheckboxGroup v-model="checkList">
    <AmCheckbox label="Option A" value="Value A" />
    <AmCheckbox label="Option B" value="Value B" />
    <AmCheckbox label="Option C" value="Value C" />
    <AmCheckbox label="disabled" value="Value disabled" disabled />
    <AmCheckbox label="selected and disabled" value="Value selected and disabled" disabled />
  </AmCheckboxGroup>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import AmInput from '@/components/input/AmInput.vue'
import AmInputNumber from '@/components/input/AmInputNumber.vue'
import AmForm from '@/components/form/AmForm.vue'
import AmFormItem from '@/components/form/AmFormItem.vue'
import AmButtonAction from './components/button/AmButtonAction.vue'
import AmCheckboxGroup from './components/checkbox/AmCheckboxGroup.vue'
import AmSwitch from '@/components/switch/AmSwitch.vue'
import AmSelect from '@/components/select/AmSelect.vue'
import AmOption from '@/components/select/AmOption.vue'
import AmMultipleSelect from '@/components/select/AmMultipleSelect.vue'

const activeName = ref('first')

const num = ref(1)
const radio = ref(3)
const checkList = ref(['Value selected and disabled', 'Value A'])
const phone = ref('')
const dialogVisible = ref(false)
const dialogRef = ref()

const resetDialogPosition = () => {
  dialogRef.value?.resetPosition()
}

const handleChange = (value: number) => {
  console.log('handleChange', value)
}

const categories = [
  {
    id: 1,
    name: 'New Category',
    serviceList: [
      {
        id: 1,
        name: 'Service 1',
        minCapacity: 1,
        maxCapacity: 1,
        price: 1.11,
        customPricing:
          '{"enabled":true,"durations":{"1800":{"price":10.11,"rules":[]},"10800":{"price":33.33,"rules":[]}}}',
        status: 'visible'
      },
      {
        id: 2,
        name: 'Service 234',
        minCapacity: 1,
        maxCapacity: 1,
        price: 0,
        customPricing: '{"enabled":false,"durations":{}}',
        status: 'visible'
      }
    ]
  },
  {
    id: 2,
    name: 'Empty Category',
    serviceList: [
      {
        id: 3,
        name: 'Category 2 service',
        minCapacity: 1,
        maxCapacity: 1,
        price: 0,
        customPricing: '{"enabled":false,"durations":{}}',
        status: 'visible'
      }
    ]
  }
]
const filteredCategories = [
  {
    value: 1,
    label: 'New Category',
    children: [
      { value: 1, label: 'Service 1' },
      { value: 2, label: 'Service 234' }
    ]
  },
  { value: 2, label: 'Empty Category', children: [{ value: 3, label: 'Category 2 service' }] }
]

const value1 = ref([])
const value2 = ref('')
const inputRef = ref()

const formItemRef = ref()
const theme = ref<'light' | 'dark'>('light')

const localSort = ref('')

const employee = ref({
  pictureThumbPath:
    'https://ashallendesign.ams3.cdn.digitaloceanspaces.com/rMbsGOyK6i1KjNkbXff8qLohzM1nWQA8HNGwHF0J.png'
})

const openMediaModal = () => {
  console.log('openMediaModal')
}

const deleteImage = () => {
  console.log('deleteImage')
}

const clearInput = () => {
  formItemRef.value.updateHasValue()
}

const tableData = [
  {
    date: '2016-05-03',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles'
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles'
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles'
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles'
  }
]

const ruleForm = ref({
  name: ''
  // input: '',
  // select: '',
  // textarea: '',
  // datepicker: '',
  // phone: ''
})

const formatDate = (something) => {
  return something.slice(1)
}

const aa = ref(1)
const status = ref(null)
const tooltip = ref(true)
const editorState = ref('')

const form = ref()

const vas = ref({
  name: [],
  surname: ''
})

const rules = ref({
  name: { required: true, message: 'Please input name', trigger: 'blur' },
  surname: { required: true, message: 'Please input surname', trigger: 'blur' }
  // input: [
  //   { required: true, message: 'Please input', trigger: 'submit' },
  //   { min: 3, max: 5, message: 'Length should be 3 to 5', trigger: 'submit' }
  // ],
  // select: [
  //   {
  //     required: true,
  //     message: 'Please select ',
  //     trigger: 'submit'
  //   }
  // ]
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

const statusOptions = [
  {
    value: 'approved',
    label: 'Approved',
    icon: 'check-circle',
    iconColor: 'var(--map-status-success-symbol-0)'
  },
  {
    value: 'pending',
    label: 'Pending',
    icon: 'arrow-tail-refresh',
    iconCategory: 'arrows',
    iconColor: 'var(--map-status-warning-symbol-1)'
  },
  {
    value: 'canceled',
    label: 'Canceled',
    icon: 'close-circle',
    iconColor: 'var(--map-status-error-symbol-1)'
  },
  {
    value: 'rejected',
    label: 'Rejected',
    icon: 'rejected',
    iconColor: 'var(--map-accent-blossom-symbol-2)'
  },
  {
    value: 'no-show',
    label: 'No-Show',
    icon: 'user-no-show-1',
    iconColor: 'var(--map-accent-blossom-symbol-0)'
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
