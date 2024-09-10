<template>
  <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
    Switch Theme
  </AmButtonOption>
  <div>
    <AmSearch
      v-model="ruleForm.input"
      placeholder="Search customers..."
      :should-collapse-on-mobile="false"
    />
    <br />
    <br />
    <AmStatusDropdownButton size="l" icon="check-circle" type="success">Active</AmStatusDropdownButton>
    <br />
    <AmStatusDropdownButton size="m" icon="check-circle" type="success">Active</AmStatusDropdownButton>
    <br />
    <AmStatusDropdownButton icon="check-circle" type="success">Active</AmStatusDropdownButton>
    <br />
    <AmStatusDropdownButton size="s" icon="check-circle" type="success">Active</AmStatusDropdownButton>
    <br />
    <AmStatusDropdownButton size="xs" icon="check-circle" type="success">Active</AmStatusDropdownButton>
    <br />
    <AmStatusDropdownButton icon="close-circle" type="error">Canceled</AmStatusDropdownButton>
    <br />
    <AmStatusDropdownButton icon="arrow-tail-refresh" icon-category="arrows" type="warning">Pending</AmStatusDropdownButton>
    <br />
    <AmStatusDropdownButton icon="clock-circle" icon-type="outline" type="yellow">Waiting...</AmStatusDropdownButton>
    <br />
    <AmStatusDropdownButton icon="rejected" type="dusk">Rejected</AmStatusDropdownButton>
    <br />
    <AmStatusDropdownButton icon="user-no-show-1" type="blossom">No-Show</AmStatusDropdownButton>
    <br />
    <AmStatusDropdownButton icon="cart" type="deep-denim">Full</AmStatusDropdownButton>
    <br />
    <AmStatusDropdownButton icon="cart" type="ocean">Prepaid</AmStatusDropdownButton>
    <br />
    <br />
    <AmFilter
      v-model="status"
      size="xs"
      icon="check-circle"
      placeholder="Status"
      clearable
      :options="statusOptions"
    />
    <br />
    <br />
    <AmTabs v-model="activeName" class="demo-tabs">
      <AmTabPane label="User" name="first">User</AmTabPane>
      <AmTabPane label="Config" name="second">Config</AmTabPane>
      <AmTabPane label="Role" name="third">Role</AmTabPane>
      <AmTabPane label="Task" name="fourth">Task</AmTabPane>
    </AmTabs>
    <br />
    <br />
    <AmIcon name="rejected" color="red" />
    <br />
    <br />
    <AmTable
      :data="tableData"
      :default-sort="{ prop: 'date', order: 'descending' }"
      style="width: 100%"
    >
      <AmTableColumn prop="date" label="Date" :sortable="true" :width="180" />
      <AmTableColumn prop="name" label="Name" :sortable="true" :width="180" />
      <AmTableColumn prop="address" :width="500" label="Address" />
    </AmTable>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import AmSearch from './components/search/AmSearch.vue'
import AmStatusDropdown from './components/status-dropdown/AmStatusDropdownButton.vue'

const activeName = ref('first')

const theme = ref<'light' | 'dark'>('light')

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
    date: '2016-05-04',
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

const status = ref(null)
const tooltip = ref(true)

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
