<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <AmIcon name="plug" color="var(--map-base-danube-symbol-2)" />
    <AmIcon name="plug" color="var(--map-base-danube-symbol-2)" type="line" />
    <AmIcon name="plug" color="var(--map-base-danube-symbol-2)" type="outline"  />
    <AmTable :data="tableData" style="width: 100%" group-by="city">
      <AmTableColumn prop="date" label="Date" width="180" />
      <AmTableColumn prop="name" label="Name" width="180" />
      <AmTableColumn prop="address" label="Address" width="200" />
      <AmTableColumn prop="city" label="City" width="200" />
    </AmTable>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'

const isDark = ref(false)

const tableData = [
  {
    date: '2016-05-03',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
    city: 'Los Angeles'
  },
  {
    date: '2016-05-02',
    name: 'Sarah',
    address: '742 Evergreen Terrace, Springfield',
    city: 'Springfield'
  },
  {
    date: '2016-05-04',
    name: 'John',
    address: '221B Baker Street, London',
    city: 'London'
  },
  {
    date: '2016-05-01',
    name: 'Emma',
    address: '1234 Elm Street, Springfield',
    city: 'Springfield'
  },
  {
    date: '2016-05-06',
    name: 'Michael',
    address: '555 Palm Avenue, Los Angeles',
    city: 'Los Angeles'
  },
  {
    date: '2016-05-07',
    name: 'Lisa',
    address: '888 Oak Road, London',
    city: 'London'
  },
  {
    date: '2016-05-08',
    name: 'David',
    address: '999 Pine Street, Springfield',
    city: 'Springfield'
  },
  {
    date: '2016-05-09',
    name: 'Anna',
    address: '777 Hollywood Blvd, Los Angeles',
    city: 'Los Angeles'
  }
]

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
