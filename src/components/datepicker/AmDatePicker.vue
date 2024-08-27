<template>
  <div ref="amDatePickerRef" class="am-date-picker">
    <ElConfigProvider>
      <ElDatePicker
        v-model="localModelValue"
        class="am-input am-input__size__default"
        v-bind="{ ...$props, ...$attrs }"
        popper-class="am-date-picker-popper"
        :popper-options="{ placement: 'bottom-start' }"
        :prefix-icon="null"
      />
    </ElConfigProvider>
  </div>
</template>

<script setup lang="ts">
import type { DateModelType } from 'element-plus'
import { dayjs } from 'element-plus'
import { computed, h, nextTick, ref, shallowRef } from 'vue'

const props = defineProps<{
  modelValue?: string | number | Date | [DateModelType, DateModelType] | null
  disabled?: boolean
  clearable?: boolean
  weekStart?: number
}>()

const emit = defineEmits(['update:modelValue'])

const amDatePickerRef = ref()

// const prefixIcon = shallowRef({
//   render() {
//     return h(AmIcon, {
//       name: 'calendar-mark',
//       size: 'xs',
//       color: 'var(--map-base-danube-symbol-2)'
//     })
//   }
// })

dayjs['en'].weekStart = props.weekStart !== undefined ? props.weekStart : 1

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
    nextTick(() => {
      amDatePickerRef.value.querySelector('.el-input__inner').blur()
    })
  }
})
</script>

<style lang="scss">
// Date Picker
.am-date-picker {
  width: 100%;

  // Input
  .am-input {
    width: 100%;

    // Element Input
    &.el-input {
      height: 40px;

      // Input Wrapper
      .el-input__wrapper {
        display: flex;
        border-radius: 8px;
        box-shadow: none;
        padding: 0 12px;
        border: 1px solid var(--map-base-danube-stroke-1);
        overflow: hidden;
        background-color: transparent;
        outline: none;
        gap: 4px;
        height: 40px;
        @include transition(border-color);

        // Input
        input {
          padding: 0;
          font-size: 16px;
          font-style: normal;
          font-weight: 400;
          line-height: 22px;
          color: var(--map-base-yankees-text-0);
          opacity: 0.8;
          border: none;
          box-shadow: none;
          background-color: transparent;
        }

        // Suffix
        .el-input__suffix {
          margin: 0;
          width: 24px;

          // Suffix Inner
          .el-input__suffix-inner {
            width: 24px;

            // Clear Icon
            .clear-icon {
              margin: 0;

              // Before
              &:before {
                color: var(--map-base-danube-symbol-2);
                font-style: normal;
                font-family: 'icomoon', serif;
                content: '\e908' !important;
                display: flex;
                justify-content: center;
                width: 24px;
                font-size: 24px;
              }

              // SVG
              svg {
                display: none;
              }
            }
          }
        }
      }

      // Input Inner
      .el-input__inner {
        @include flipProperty('padding-left', 'padding-right', 0);
      }

      // Prefix
      .el-input__prefix {
        display: none;
      }
    }
  }
}

// Date Picker Popper
.am-date-picker-popper.el-popper {
  display: flex;
  padding: 16px;
  flex-direction: column;
  align-items: center;
  border: none;
  box-shadow:
    0px 12px 32px 4px rgba(0, 0, 0, 0.04),
    0px 8px 20px 0px rgba(0, 0, 0, 0.08);
  border-radius: 4px;
  background: var(--theme-ground-level-2-foreground);

  // Date Picker
  .el-date-picker {
    width: 280px;
    border-radius: 0;
    background: var(--theme-ground-level-2-foreground);

    // Panel Body
    .el-picker-panel__body {
      display: flex;
      flex-direction: column;

      // Header
      .el-date-picker__header {
        height: 24px;
        box-sizing: content-box;
        margin: 0;
        padding-bottom: 16px;
        display: flex;
        justify-content: center;
        align-items: center;

        // Label
        .el-date-picker__header-label {
          font-size: 16px;
          font-style: normal;
          font-weight: 500;
          padding: 0 2px;
          color: var(--theme-main-text-0);

          // Hover
          &:hover {
            color: var(--map-brand-primary-symbol-0);
          }
        }

        // Prev & Next Button
        .el-date-picker__prev-btn,
        .el-date-picker__next-btn {
          display: flex;
          gap: 2px;
          line-height: 24px;
          height: 24px;

          // Icon
          i {
            display: none;
          }

          // Button
          button {
            width: 24px;
            height: 24px;
            padding: 0;
            margin: 0;
            display: flex;
            border-radius: 4px;
            text-align: center;
            align-items: center;
            justify-content: center;

            // Hover & Active
            &:hover,
            &:active {
              // Before
              &:before {
                color: var(--map-brand-primary-symbol-0);
              }
            }

            // Before
            &:before {
              font-family: 'icomoon', serif;
              font-size: 20px;
              color: var(--map-base-danube-symbol-2);
            }
          }

          // Previous Year
          .d-arrow-left:before {
            content: '\e904';

            // RTL
            @include rtl {
              content: '\e905';
            }
          }

          // Previous Month
          .arrow-left:before {
            content: '\e902';

            // RTL
            @include rtl {
              content: '\e903';
            }
          }

          // Next Year
          .d-arrow-right:before {
            content: '\e905';

            // RTL
            @include rtl {
              content: '\e904';
            }
          }

          // Next Month
          .arrow-right:before {
            content: '\e903';

            // RTL
            @include rtl {
              content: '\e902';
            }
          }
        }

        // Prev Button
        .el-date-picker__prev-btn {
          @include flipProperty('margin-right', 'margin-left', auto);
        }

        // Next Button
        .el-date-picker__next-btn {
          @include flipProperty('margin-left', 'margin-right', auto);
        }
      }

      // Content
      .el-picker-panel__content {
        margin: 0;
        width: 100%;

        // Date Table
        .el-date-table {
          // Table Body
          tbody {
            display: flex;
            flex-direction: column;

            // Table Row
            tr {
              display: flex;

              // Header
              th {
                font-size: 12px;
                font-style: normal;
                font-weight: 400;
                color: var(--map-base-yankees-text--1);
                border-bottom: solid 1px var(--theme-divider);
                padding: 3px 8px;
                box-sizing: border-box;
                flex: 1;
              }

              // Days
              td {
                width: 40px;
                height: 36px;
                padding: 0;
                flex: 1;
                color: var(--map-base-yankees-text-0);
                border-radius: 2px;
                @include transition(0.1s);

                // Hover
                &:hover {
                  color: var(--map-brand-primary-symbol-0);
                }

                // Prev & Next Month
                &.prev-month,
                &.next-month {
                  color: var(--theme-main-text-0);
                  opacity: 0.5;
                }
              }
            }

            // Date Row
            .el-date-table__row {
              display: flex;

              // TD
              td {
                // Today
                &.today {
                  // Cell
                  .el-date-table-cell {
                    // Cell Text
                    .el-date-table-cell__text {
                      font-weight: 500;
                      color: var(--map-brand-primary-symbol-0);
                    }
                  }
                }

                // Current
                &.current {
                  color: $primitive-white;
                  // Cell
                  .el-date-table-cell {
                    // Cell Text
                    .el-date-table-cell__text {
                      color: $primitive-white;
                      background-color: var(--map-brand-primary-symbol-0);
                    }
                  }
                }

                // Date Cell
                .el-date-table-cell {
                  padding: 0;
                  height: 36px;
                  display: flex;
                  align-items: center;
                  justify-content: center;

                  // Cell Text
                  .el-date-table-cell__text {
                    font-size: 12px;
                    font-style: normal;
                    font-weight: 400;
                  }
                }
              }
            }
          }
        }

        // Moth & Year Tables
        .el-month-table,
        .el-year-table {
          display: flex;
          padding-top: 4px;

          // Body
          tbody {
            flex-direction: column;
            display: flex;
            flex: 1;
            gap: 8px;

            // Table Row
            tr {
              display: flex;

              // Data Cell
              td {
                padding: 0;
                border-radius: 4px;
                display: flex;
                cursor: default;
                width: 70px;
                @include transition(0.1s);

                // Today
                &.today {
                  // Cell Text
                  .el-date-table-cell__text {
                    color: var(--map-brand-primary-symbol-0);
                    font-weight: 500;
                  }
                }

                // Current
                &.current {
                  background: var(--map-brand-primary-fill-0);

                  // Cell Text
                  .el-date-table-cell__text {
                    color: $primitive-white;
                    background: var(--map-brand-primary-fill-0);
                  }
                }

                // Div
                div {
                  padding: 0;
                  height: 28px;
                }

                // Span
                span {
                  line-height: 28px;
                  height: 28px;
                  color: var(--theme-main-text-0);
                  padding: 0;
                  display: flex;
                  align-items: center;
                  font-size: 12px;
                  font-style: normal;
                  font-weight: 400;
                  margin: 0;
                  justify-content: center;
                  flex: 1;
                  border-radius: 8px;
                }
              }
            }
          }
        }

        // Moth Table Cell
        .el-month-table td {
          // Hover
          &:hover {
            background: var(--theme-hover);
            cursor: pointer;
          }
        }

        // Year Table Cell
        .el-year-table td {
          // Hover
          &.available:not(.current):hover {
            cursor: pointer;
            background: var(--theme-hover);
          }

          // Hover
          &.available:hover {
            cursor: pointer;
          }
        }
      }
    }
  }

  // Popper Arrow
  .el-popper__arrow:before {
    content: none;
    border: none;
  }
}
</style>
