<template>
  <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
    Switch Theme
  </AmButtonOption>

  <AmAvatar size="xl" icon="package-2" circle-color="red" />
  <br />
  <am-input-number v-model="aa" :min="1" />
  <div class="am-mb-12" />
  <am-input v-model="aa" />
  <div>
    <!-- Sort -->
    <AmFilter
      v-model="localSort"
      icon="sort"
      placeholder="Sort"
      :clearable="true"
      :options="[
        {
          value: 'date',
          label: 'Date'
        },
        {
          value: 'name',
          label: 'Name'
        },
        {
          value: 'address',
          label: 'Address'
        }
      ]"
      :show-only-icon-on-mobile="true"
      :searchable="false"
      class="amd-page-toolbar__actions__sort"
    />
    <!-- /Sort -->
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import AmSearch from './components/search/AmSearch.vue'
import AmStatusDropdown from './components/status-dropdown/AmStatusDropdownButton.vue'
import AmAvatarGroup from './components/avatar/AmAvatarGroup.vue'
import AmInput from '@/components/input/AmInput.vue'
import AmInputNumber from '@/components/input/AmInputNumber.vue'

const activeName = ref('first')

const theme = ref<'light' | 'dark'>('light')

const localSort = ref('')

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
  input: '',
  select: '',
  textarea: '',
  datepicker: '',
  phone: ''
})

const formatDate = (something) => {
  return something.slice(1)
}

const aa = ref(1)
const status = ref(null)
const tooltip = ref(true)
const editorState = ref('')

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
