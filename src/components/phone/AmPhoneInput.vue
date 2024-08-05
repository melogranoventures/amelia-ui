<template>
  <MazPhoneNumberInput
    v-model="localModelValue"
    class="am-phone-input"
    v-bind="{ ...$props, ...$attrs }"
    fetch-country
    label=""
    no-example
    @blur="onBlur()"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import 'maz-ui/styles'

const props = defineProps<{
  modelValue?: string | undefined
}>()

const emit = defineEmits(['update:modelValue', 'blur'])

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const onBlur = () => {
  emit('blur')
}
</script>

<style lang="scss">
// Phone Input
.am-phone-input {
  // Moz Phone Number Input
  &.m-phone-number-input {
    // Country Selector
    .m-country-selector {
    }

    // Input
    .m-input {
      // Input Wrapper
      .m-input-wrapper {
        // Input Wrapper Input
        .m-input-wrapper-input {
          // Native Input
          input {
            font-size: 16px;
            font-style: normal;
            font-weight: 400;
            padding: 0 16px;
          }

          // Input Label
          .m-input-label {
            display: none;
          }
        }
      }
    }
  }
}
</style>
