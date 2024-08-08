<template>
  <MazPhoneNumberInput
    v-model="localModelValue"
    class="am-phone-input"
    v-bind="{ ...$props, ...$attrs }"
    fetch-country
    label=""
    no-example
    no-search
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
    flex-direction: row !important;

    // Hover
    &:hover {
      // Input Wrapper
      .m-input-wrapper {
        border-color: var(--map-brand-primary-stroke-0) !important;
      }
    }

    // Common Input (Country Selector & Phone Input)
    .m-input {
      height: 40px;

      // Input Wrapper
      .m-input-wrapper {
        border-width: 1px;
        border-color: var(--map-base-danube-stroke-1);
        border-radius: 0px;
        background-color: transparent;

        // Input Wrapper Input
        .m-input-wrapper-input {
          // Native Input
          input {
            font-size: 16px;
            font-style: normal;
            font-weight: 400;
            padding: 0 16px 0 4px;
            color: var(--map-base-yankees-text-0);
            box-shadow: none;
            outline: none;
          }

          // Input Label
          .m-input-label {
            display: none;
          }
        }
      }
    }

    // Country Selector
    .m-country-selector {
      min-width: inherit !important;

      // Select
      .m-country-selector__select {
        width: 68px !important;

        // Input
        .m-input {
          width: 68px;

          // Input Wrapper
          .m-input-wrapper {
            @include flipProperty('border-bottom-left-radius', 'border-bottom-right-radius', 8px);
            @include flipProperty('border-top-left-radius', 'border-top-right-radius', 8px);
            @include flipProperty('border-right', 'border-left', none);

            // Input Wrapper Input
            .m-input-wrapper-input {
              // Native Input
              input {
                width: 0;
                padding: 0 !important;
              }
            }

            // Arrow
            .m-input-wrapper-right {
              padding: 0;

              // Button
              button {
                padding: 0;
                transition: var(--el-transition-duration);
                outline: none;

                // Svg
                svg {
                  display: none;
                }

                // Before
                &:before {
                  color: var(--map-base-danube-symbol-2);
                  font-size: 24px;
                  width: 24px;
                  height: 24px;
                  line-height: normal;
                  font-family: 'icomoon', serif;
                  content: '\e907';
                  font-style: normal;
                }
              }
            }
          }
        }

        // Open
        &.--is-open {
          // Arrow
          .m-input-wrapper-right {
            // Button
            button {
              transform: rotate(180deg);
            }
          }
        }

        // Popper
        .m-select-list {
          transform: translate(0, 4px) !important;
          box-shadow: var(--shadow-500);
          border-radius: 4px;
          border: none;
          background: var(--theme-ground-level-2-foreground);
          min-width: 120px;
          padding: 8px 0px;

          // Scroll Wrapper
          .m-select-list__scroll-wrapper {
            gap: 0;
            @include flipProperty('margin-right', 'margin-left', 4px);
            @include scrollbar();

            // Option
            .m-select-list-item {
              padding: 0 8px;
              height: 36px;
              overflow: hidden;
              border-radius: 0;
              cursor: pointer;
              -webkit-tap-highlight-color: transparent;
              color: var(--map-base-yankees-text-0);

              // Hover
              &:hover {
                background: var(--theme-hover);
              }

              // Selected
              &.--is-keyboard-selected.--is-selected {
                background: var(--theme-main-brand-o10);
                color: var(--theme-main-brand-0);
              }

              // Item
              .m-country-selector__select__item {
                gap: 8px;
                font-size: 14px;
                font-style: normal;
                font-weight: 400;

                // Selected
                .maz-font-semibold {
                  font-weight: 400;
                }
              }
            }
          }
        }
      }

      // Flag
      .m-country-selector__country-flag {
        top: 50%;
        transform: translateY(-50%);
        bottom: unset;
        height: 100%;
        @include flipProperty('left', 'right', 0);
        @include flipProperty('padding-left', 'padding-right', 16px);
        @include flipProperty('padding-right', 'padding-left', 4px);
      }
    }

    // Phone Input
    .m-phone-input {
      margin-top: 0 !important;
      min-width: unset;
      flex: 1 1 auto !important;
      @include flipProperty('margin-left', 'margin-right', 0);

      // Input Wrapper
      .m-input-wrapper {
        @include flipProperty('border-top-right-radius', 'border-top-left-radius', 8px !important);
        @include flipProperty(
          'border-bottom-right-radius',
          'border-bottom-left-radius',
          8px !important
        );
        @include flipProperty('border-left', 'border-right', none);
      }
    }

    // Focus Within
    &:focus-within {
      // Input Wrapper
      .m-input-wrapper {
        border-color: var(--map-brand-primary-stroke-0) !important;
      }
    }
  }
}
</style>
