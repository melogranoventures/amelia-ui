<template>
  <div>
    <AmButtonOption class="theme-switch" active input-size="l" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>

    <br />
    <div class="am-flex am-flex-direction-column am-gap-24">
      <AmAlert
        type="neutral"
        title="Cron Instruction"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        description-tooltip="Cron Instruction Cron Instruction Cron Instruction Cron Instruction"
        full-width
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'

const filterValue = ref([])
const filterValue2 = ref([])
const color = ref('#000000')
const editorContent = ref('')
const filterOptions = ref([
  {
    id: 1,
    label: 'Hair Care',
    value: 1,
    children: [
      { label: 'Deep Conditioning', value: 3 },
      { label: 'Luxe Hair Coloring', value: 2 },
      { label: 'Signature Haircut', value: 1 }
    ]
  },
  {
    id: 2,
    label: 'Skin Care',
    value: 2,
    children: [
      { label: 'Acne Solution Therapy', value: 6 },
      { label: 'Anti-Aging Rejuvenation', value: 5 },
      { label: 'Radiant Glow Facial', value: 4 }
    ]
  },
  {
    id: 3,
    label: 'Group Beauty Workshops',
    value: 3,
    children: [
      { label: 'Beauty and Makeup Masterclass', value: 7 },
      { label: 'Advanced Hair Styling Workshop', value: 8 },
      { label: 'Skincare Fundamentals Class', value: 9 }
    ]
  },
  {
    id: 4,
    label: 'Recurring Beauty Treatments',
    value: 4,
    children: [
      { label: 'Monthly Skin Vitality Program', value: 10 },
      { label: 'Bi-weekly Hair Maintenance', value: 11 },
      { label: 'Weekly Relaxation Package', value: 12 }
    ]
  },
  {
    id: 5,
    label: 'Wellness & Spa',
    value: 5,
    children: [
      { label: 'Hot Stone Massage', value: 13 },
      { label: 'Aromatherapy Session', value: 14 },
      { label: 'Full Body Detox Treatment', value: 15 }
    ]
  }
])
const filterOptions2 = ref([
  {
    id: 1,
    label: 'Hair Care',
    value: 1
  },
  {
    id: 2,
    label: 'Skin Care',
    value: 2
  },
  {
    id: 3,
    label: 'Group Beauty Workshops',
    value: 3
  },
  {
    id: 4,
    label: 'Recurring Beauty Treatments',
    value: 4
  },
  {
    id: 5,
    label: 'Wellness & Spa',
    value: 5
  }
])
const filterLoading = ref(false)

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
