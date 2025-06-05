<template>
  <div>
    <AmButtonOption
      class="theme-switch"
      active
      input-size="l"
      type="border"
      @click="toggleTheme"
    >
      Switch Theme
    </AmButtonOption>

    <br />
    <div class="am-flex am-flex-direction-column am-gap-24">
      <AmFormItem label="Name" prop="name" show-translate @translate="test()">
        <AmInput v-model="inputValue" icon-start="srb" icon-start-category="flags" />
      </AmFormItem>
      <AmIcon name="alb" category="flags" />
      <AmIcon name="srb" category="flags" />
      <AmTable :data="tableData" style="width: 100%">
        <AmTableColumn :fixed="true" type="selection" />
        <AmTableColumn prop="date" label="Date" width="180" />
        <AmTableColumn prop="name" label="Name" width="180" />
        <AmTableColumn prop="address" label="Address" width="180" />
        <AmTableColumn prop="date" label="Date" width="180" />
        <AmTableColumn prop="name" label="Name" width="180" />
        <AmTableColumn prop="address" label="Address" width="180" />
        <AmTableColumn prop="date" label="Date" width="180" />
        <AmTableColumn prop="name" label="Name" width="180" />
        <AmTableColumn prop="address" label="Address" width="180" />
        <AmTableColumn prop="date" label="Date" width="180" />
        <AmTableColumn prop="name" label="Name" width="180" />
        <AmTableColumn prop="address" label="Address" width="180" />
        <AmTableColumn fixed="right" type="scroll">
          <template #default="scope">
            <AmButtonAction icon-start="dots" type="ghost" priority="secondary" size="xs" />
          </template>
        </AmTableColumn>
      </AmTable>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'

const inputValue = ref('')

const isDark = ref(false)
const toggleTheme = () => {
  isDark.value = !isDark.value
  nextTick(() => {
    if (isDark.value) {
      document.body.classList.add('am-theme-dark')
    } else {
      document.body.classList.remove('am-theme-dark')
    }
  })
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

const test = () => {
  console.log('test')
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
