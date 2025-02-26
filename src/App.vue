<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <AmFormItem label="Date">
      <AmDatePicker v-model="date" />
    </AmFormItem>
  </div>

  <br />
  <AmUpload
    v-model="uploadCustomersFile"
    drag
    action=""
    :multiple="false"
    :auto-upload="false"
    :show-file-list="false"
    upload-requirements="Text require subtitle"
    title="Drop files here or click to upload"
  />

  <AmUploadItem :upload-requirements="'svg, jpg, png'" title="Upload files" />

  <br><br>
  <AmFilter
    v-model="eventsParams"
    size="xs"
    icon="ticket"
    placeholder="Event"
    clearable
    :options="events"
  />
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'
import AmDatePicker from './components/datepicker/AmDatePicker.vue'
import AmUpload from '@/components/upload/AmUpload.vue'
import AmUploadItem from '@/components/upload/AmUploadItem.vue'

const isDark = ref(false)

const date = ref('2025-01-28')

const uploadCustomersFile = ref(null)

const events = ref([{value: 1, label: 'event123', children: [{value: 1, label: 'event5'}], subtitle: '2024-02-02'}, {value: 2, label: 'event456'}])
let eventsParams: number[] = []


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
