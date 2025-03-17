<template>
  <div>
    <AmTimeline>
      <AmTimelineItem timestamp="From" placement="top">
        <div class="medium-16">Wednesday, 26 April, 2024</div>
        <div class="regular-16">9:00am - 10:00am</div>
      </AmTimelineItem>
      <AmTimelineItem timestamp="To" placement="top" color="var(--map-brand-primary-fill-0)">
        <div class="medium-16">Friday, 30 April, 2024</div>
        <AmTimeSelect label="Time" class="am-mt-16" v-model="time" />
      </AmTimelineItem>
    </AmTimeline>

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


  <br><br>

  <p :style="{'color' : color}"> test color </p>
  <AmAvatarUpload
    image-src="https://www.google.com/url?sa=i&url=https%3A%2F%2Fpixabay.com%2Fimages%2Fsearch%2Ftest%2F&psig=AOvVaw1waFnxuSNHrmB0h7QJCZX2&ust=1742296064689000&source=images&cd=vfe&opi=89978449&ved=0CBcQjhxqFwoTCID5gOL8kIwDFQAAAAAdAAAAABAE"
    style="margin-left: 20px"
    :color="color"
    @save-color="save"
  />

  <br><br><br>

  <AmEditor ref="editorRef" v-model="description" />

</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'
import AmDatePicker from './components/datepicker/AmDatePicker.vue'
import AmUpload from '@/components/upload/AmUpload.vue'
import AmUploadItem from '@/components/upload/AmUploadItem.vue'
import AmTimeline from '@/components/timeline/AmTimeline.vue'
import AmTimeSelect from '@/components/select/AmTimeSelect.vue'

const time = ref('09:00')

const isDark = ref(false)

const date = ref('2025-01-28')

const uploadCustomersFile = ref(null)

const events = ref([{value: 1, label: 'event123', children: [{value: 1, label: 'event5'}], subtitle: '2024-02-02'}, {value: 2, label: 'event456'}])
const eventsParams: number[] = []


let color = ref('#7a69ee')
let description = ref()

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

const save = (c) => {
  console.log(c)
  color.value = c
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
