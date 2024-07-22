<template>
  <AmButtonOption class="theme-switch" active size="l" type="border" @click="toggleTheme">
    Switch Theme
  </AmButtonOption>
  <div>
    <br />
    <AmDropdown placement="bottom-end" trigger="click" :teleported="false">
      <AmButtonAction priority="secondary" type="ghost" size="l" icon-start="dots" />
      <template #dropdown>
        <AmDropdownMenu>
          <!-- TODO: Redesign - Internationalization -->
          <AmDropdownItem icon="sun">Light Theme</AmDropdownItem>
          <AmDropdownItem icon="moon">Dark Theme</AmDropdownItem>
          <AmDropdownItem icon="notes-tips" divided>Documentation</AmDropdownItem>
          <AmDropdownItem icon="video">Watch New Tutorials</AmDropdownItem>
          <AmDropdownItem icon="star">New Update</AmDropdownItem>
          <AmDropdownItem icon="chat-round-dots" divided>Support</AmDropdownItem>
        </AmDropdownMenu>
      </template>
    </AmDropdown>
    <br />
    <br />
    <AmButtonAction icon-start="notes-tips" />
    <br />
    <br />
    <AmButtonExpanding icon-start="notes-tips" size="xs" />
    <br />
    <br />
    <AmButtonExpanding icon-start="video" />
    <br />
    <br />
    <AmButtonExpanding icon-start="star" color="magenta">New Update</AmButtonExpanding>
    <br />
    <br />
    <br />
    <br />
    <br />
    <AmBreadcrumb>
      <AmBreadcrumbItem :to="{ path: '/' }">Customers</AmBreadcrumbItem>
      <AmBreadcrumbItem>promotion list</AmBreadcrumbItem>
    </AmBreadcrumb>

    <br />
    <br />
    <br />
    <br />
    <br />
    <AmAlert title="This is a success alert" />
    <br />
    <br />
    <br />
    <br />
    <br />
    <AmSelect v-model="value" placeholder="Select" size="large" style="width: 240px">
      <AmOption v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
    </AmSelect>
    <br />
    <br />
    <br />
    <br />
    <br />
    <AmUpload
      v-model="upload"
      drag
      action=""
      :multiple="false"
      :auto-upload="false"
      :show-file-list="false"
    />
    <br />
    <br />
    <AmDialog v-model="dialogVisible" title="Tips" subtitle="some random text" width="500">
      <span>This is a message</span>
      <br />
      <br />
      <span>This is a message</span>
      <br />
      <br />
      <span>This is a message</span>
      <br />
      <br />
      <span>This is a message</span>
      <br />
      <br />
    </AmDialog>

    <AmDialog v-model="dialogVisible2" title="Tips" width="500">
      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
      been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
      galley of type and scrambled it to make a type specimen book. It has survived not only five
      centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It
      was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum
      passages, and more recently with desktop publishing software like Aldus PageMaker including
      versions of Lorem Ipsum. Lorem Ipsum is simply dummy text of the printing and typesetting
      industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when
      an unknown printer took a galley of type and scrambled it to make a type specimen book. It has
      survived not only five centuries, but also the leap into electronic typesetting, remaining
      essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets
      containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus
      PageMaker including versions of Lorem Ipsum. Lorem Ipsum is simply dummy text of the printing
      and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since
      the 1500s, when an unknown printer took a galley of type and scrambled it to make a type
      specimen book. It has survived not only five centuries, but also the leap into electronic
      typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release
      of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing
      software like Aldus PageMaker including versions of Lorem Ipsum. Lorem Ipsum is simply dummy
      text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard
      dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled
      it to make a type specimen book. It has survived not only five centuries, but also the leap
      into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s
      with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with
      desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
    </AmDialog>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, watch, type Ref } from 'vue'
import AmMessage from './plugins/amMessage'
import { ElMessage, type UploadUserFile } from 'element-plus'
import AmCheckbox from './components/checkbox/AmCheckbox.vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'
import AmButtonExpanding from '@/components/button/AmButtonExpanding.vue'
import AmBadge from '@/components/badge/AmBadge.vue'
import AmOption from '@/components/select/AmOption.vue'
import AmSelect from '@/components/select/AmSelect.vue'
import AmAlert from './components/alert/AmAlert.vue'
import AmThemeSwitch from './components/theme-switch/AmThemeSwitch.vue'

const handleClick = () => {
  console.log('click')
}

const value = ref('')

const theme = ref<'light' | 'dark'>('light')

watch(
  () => theme.value,
  () => {
    toggleTheme()
  }
)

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

const drawer = ref(false)
const segmented = ref('Mon')
const checked1 = ref(true)
const localSearch = ref('')
const upload = ref<UploadUserFile[] | null>(null)

const segmentedOptions = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const noShowOptions = [
  {
    id: 1,
    label: 'No Show (1)',
    icon: 'user-no-show-1',
    iconColor: 'var(--map-status-warning-symbol-0)'
  },
  {
    id: 2,
    label: 'No Show (2)',
    icon: 'user-no-show-2',
    iconColor: 'var(--map-status-warning-symbol-0)'
  },
  {
    id: 3,
    label: 'No Show (3+)',
    icon: 'user-no-show-cross',
    iconColor: 'var(--map-status-error-symbol-0)'
  }
]

const dialogVisible = ref(false)
const dialogVisible2 = ref(false)
const sort: Ref<any> = ref('')
const sortOptions = [
  {
    id: 1,
    label: 'Name Ascending'
  },
  {
    id: 2,
    label: 'Name Descending'
  },
  {
    id: 3,
    label: 'Last Booking Ascending'
  },
  {
    id: 4,
    label: 'Last Booking Descending'
  }
]

const tableData3 = null
const tableData2 = [
  {
    date: '2016-05-03',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036CA 90036CA 90036CA 90036CA 90036CA',
    tag: 'Home'
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
    tag: 'Office'
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
    tag: 'Home'
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
    tag: 'Office'
  }
]
const columns = ref([{ prop: 'name', label: 'Name', width: 180 }])

const addColumn = () => {
  columns.value.push({ prop: 'state', label: 'State', width: 180 })
}

const removeColumn = () => {
  columns.value.pop()
}

const checkAll = ref(false)
const isIndeterminate = ref(true)
const checkedCities = ref(['Shanghai', 'Beijing'])
const cities = ['Shanghai', 'Beijing', 'Guangzhou', 'Shenzhen']

const open2 = () => {
  AmMessage({
    message: 'Congrats, this is a success message.',
    duration: 300000
  })
}

const handleCheckAllChange = (val: boolean) => {
  checkedCities.value = val ? cities : []
  isIndeterminate.value = false
}
const handleCheckedCitiesChange = (value: string[]) => {
  const checkedCount = value.length
  checkAll.value = checkedCount === cities.length
  isIndeterminate.value = checkedCount > 0 && checkedCount < cities.length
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

.am-theme-dark {
  background-color: #161e27;
}
</style>

<style>
body.am-theme-dark {
  background-color: #161e27;
}

.scrollbar-flex-content {
  display: flex;
}
.scrollbar-demo-item {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100px;
  height: 50px;
  margin: 10px;
  text-align: center;
  border-radius: 4px;
  background: var(--el-color-danger-light-9);
  color: var(--el-color-danger);
}
.test-table {
  width: 1583px;
}
</style>
