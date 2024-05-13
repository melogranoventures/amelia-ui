<template>
  <AmButtonOption class="theme-switch" active size="l" type="border" @click="toggleTheme">
    Switch Theme
  </AmButtonOption>
  <div>
    <br />
    <br />
    <AmDropdown trigger="click">
      <AmButtonAction size="d" icon-start="home">Test</AmButtonAction>
      <template #dropdown>
        <AmDropdownMenu>
          <AmDropdownItem icon="info">Action 1</AmDropdownItem>
          <AmDropdownItem>Action 2</AmDropdownItem>
          <AmDropdownItem>Action 3</AmDropdownItem>
          <AmDropdownItem disabled>Action 4</AmDropdownItem>
          <AmDropdownItem divided>Action 5</AmDropdownItem>
        </AmDropdownMenu>
      </template>
    </AmDropdown>
    <br />
    <br />
    <AmSearch v-model="search" label="Search" placeholder="John Brown" />
    <br />
    <AmSearch v-model="search" variant="filled" size="m" label="Search" placeholder="John Brown" />
    <div v-if="active === 'buttons'">
      <br />
      <AmFilter v-model="select" placeholder="Select" icon-start="filter" clearable>
        <AmOption icon="settings" labe="Test"></AmOption>
        <AmOption
          v-for="option in options"
          :key="option"
          :label="option.label"
          :value="option.value"
        ></AmOption>
      </AmFilter>
      <br />
      <br />
      <el-select v-model="value" clearable placeholder="Select" style="width: 240px">
        <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <br />
      <br />
      <AmButtonExpanding icon-end="video">Watch new tutorials</AmButtonExpanding>
      <br />
      <br />
      <AmButtonExpanding icon-start="notes-tips">FAQ</AmButtonExpanding>
      <AmButtonOption type="border" icon-start="chat-round-dots" />
      <br />
      <br />
      <AmBadge>Badge</AmBadge>
      <h2>Buttons</h2>
      <AmIcon name="cart" size="d" color="#dd3333" />
      <AmIcon name="instagram" category="online-channels" />
      <AmIcon name="stripe" category="payment-methods" />
      <div class="buttons">
        <div class="buttons__group">
          <AmIcon name="home" />
          AJDE
          <AmButtonAction
            size="d"
            icon-start="arrow-right"
            icon-start-category="arrows"
            icon-start-type="outline"
            >Test</AmButtonAction
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'
import AmButtonOption from '@/components/button/AmButtonOption.vue'
import AmIcon from '@/components/icon/AmIcon.vue'
import AmFilter from '@/components/filter/AmFilter.vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'

const search = ref('')
const select = ref('')
const value = ref('')
const isDark = ref(false)
const active = ref('buttons')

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

// Toggle theme class on the body or html element
function toggleTheme() {
  isDark.value = !isDark.value
  nextTick(() => {
    search.value = '123123'
    if (isDark.value) {
      document.body.classList.add('am-theme-dark')
    } else {
      document.body.classList.remove('am-theme-dark')
    }
  })
}
</script>

<style scoped lang="scss">
.buttons {
  display: flex;
  flex-direction: column;
  gap: 16px;

  // Before
  &:before {
    display: flex;
    justify-content: center;
    font-family: 'icomoon', serif;
    content: '\e900';
  }

  &__group {
    display: flex;
    gap: 16px;
    align-items: center;
  }
}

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
</style>
