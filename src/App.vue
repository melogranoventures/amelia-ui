<template>
  <AmButtonOption class="theme-switch" active size="l" type="border" @click="toggleTheme">
    Switch Theme
  </AmButtonOption>
  <div>
    <AmCheckbox v-model="checked1" label="Option 1" size="large" />

    <AmPagination layout="prev, pager, next" :total="50" />

    <br />

    <AmSearch
      v-model="localSearch"
      class="amd-page-toolbar__actions-tablet-and-up__search"
      label="Search customers..."
      placeholder="John Doe"
    />

    <AmButtonAction size="l" icon-start="cart" @click="open2">Button</AmButtonAction>
    <AmButtonAction size="m" :loading="true" icon-start="cart" @click="open2"
      >Button</AmButtonAction
    >
    <AmButtonAction :loading="true" icon-start="cart" @click="open2">Button</AmButtonAction>
    <AmButtonAction size="s" :loading="true" icon-start="cart" @click="open2"
      >Button</AmButtonAction
    >
    <AmButtonAction size="xs" :loading="true" icon-start="cart" @click="open2"
      >Button</AmButtonAction
    >
    <AmButtonAction size="xxs" :loading="true" icon-start="cart" @click="open2"
      >Button</AmButtonAction
    >

    <AmSegmented v-model="segmented" :options="segmentedOptions" size="small" />
    AUDIO VIDEO
    <AmIcon name="wordpress" category="online-channels" />

    <br />

    <el-button type="primary" style="margin-left: 16px" @click="drawer = true"> open </el-button>

    <AmDrawer v-model="drawer" title="I am the title">
      <span>Hi, there!</span>
    </AmDrawer>

    <AmFilter
      v-model="sort"
      icon="sort"
      placeholder="Sort"
      :clearable="true"
      :options="noShowOptions"
    />

    <AmButtonAction plain @click="dialogVisible = true"> Click to open the Dialog </AmButtonAction>

    <AmDialog v-model="dialogVisible" title="Tips" width="350" show-close>
      <span>This is a message</span>
      <template #footer>
        <AmButtonAction priority="secondary" @click="dialogVisible = false">Cancel</AmButtonAction>
        <AmButtonAction @click="dialogVisible = false">Confirm</AmButtonAction>
      </template>
    </AmDialog>

    <div class="test-table">
      <AmTable :data="tableData2">
        <AmTableColumn :fixed="true" type="selection" />
        <AmTableColumn prop="name" label="A" :width="300" />
        <AmTableColumn prop="state" label="B" :width="300" />
        <AmTableColumn prop="zip" label="C" :width="300" />
        <AmTableColumn prop="name" label="D" :width="300" />
        <AmTableColumn prop="state" label="E" :width="300" />
        <AmTableColumn prop="city" label="F1" :width="250" />
        <AmTableColumn fixed="right" type="scroll"> DDD </AmTableColumn>
      </AmTable>
    </div>
    <br />
    <br />
    <br />
    <br />
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, type Ref } from 'vue'
import AmMessage from './plugins/amMessage'
import { ElMessage } from 'element-plus'
import AmCheckbox from './components/checkbox/AmCheckbox.vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'
import AmButtonExpanding from '@/components/button/AmButtonExpanding.vue'
import AmBadge from '@/components/badge/AmBadge.vue'

const handleClick = () => {
  console.log('click')
}

const drawer = ref(false)
const segmented = ref('Mon')
const checked1 = ref(true)
const localSearch = ref('')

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
const columns = ref([
  { prop: 'date', label: 'Date', width: 180 },
  { prop: 'name', label: 'Name', width: 180 },
  { prop: 'address', label: 'Address' }
])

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
