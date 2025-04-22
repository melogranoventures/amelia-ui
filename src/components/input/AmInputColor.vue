<template>
  <div class="am-input-color">
    <AmInput v-model="localModelValue" ref="inputRef" v-click-outside="onClickOutside" readonly>
      <template #suffix>
        <div class="am-input-color__circle" :style="{ 'background-color': localModelValue }" />
      </template>
    </AmInput>
    <ColorPopover
      ref="popoverRef"
      :virtual-ref="inputRef"
      virtual-triggering
      :color="localModelValue"
      :has-reset="false"
      @save="onColorSave"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, unref, ref } from 'vue'
import { ClickOutside as vClickOutside } from 'element-plus'

const emit = defineEmits(['update:modelValue'])

const props = defineProps<{
  modelValue: string
}>()

const inputRef = ref()
const popoverRef = ref()

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const onColorSave = (color: string) => {
  localModelValue.value = color
}

const onClickOutside = () => {
  unref(popoverRef).popperRef?.delayHide?.()
}
</script>

<style lang="scss">
// Input Color
.am-input-color {
  cursor: pointer !important;
  position: relative;

  // Circle
  &__circle {
    width: 19px;
    height: 19px;
    border-radius: 50%;
    box-shadow:
      0 0 0 1.5px var(--theme-ground-level-1-foreground),
      0 0 0 2.5px var(--map-base-danube-stroke--2);
    cursor: pointer;
  }

  // Input
  .el-input__wrapper,
  .el-input__inner {
    cursor: pointer !important;
  }
}
</style>
