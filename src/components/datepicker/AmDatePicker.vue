<template>
  <div ref="amDatePickerRef" class="am-date-picker" :class="{ 'is-open': isOpen }">
    <ElConfigProvider :locale="elementLocale">
      <ElDatePicker
        v-model="localModelValue"
        class="am-input am-input__size__default"
        :class="{
          'has-value': Array.isArray(localModelValue)
            ? localModelValue.length > 0
            : localModelValue,
          'is-clearable': props.clearable
        }"
        ref="elDatePickerRef"
        v-bind="{ ...$props, ...$attrs }"
        :popper-class="`am-date-picker-popper ${props.type === 'daterange' ? 'am-date-range-popper' : ''} ${dynamicPopperBackground}`"
        :popper-options="{ placement: 'bottom-start' }"
        :prefix-icon="prefixIconComponent"
        :clear-icon="clearIconComponent"
        :range-separator="props.rangeSeparator"
        :cell-class-name="
          (date: Date) => {
            const baseClass = props.cellClassName?.(date) || ''
            const loadingClass = props.loading ? 'is-loading' : ''

            return [baseClass, loadingClass].filter(Boolean).join(' ')
          }
        "
        @change="() => emit('change', localModelValue)"
        @visible-change="handleVisibleChange"
      />
    </ElConfigProvider>
  </div>
</template>

<script setup lang="ts">
import { AmIcon } from '@/index'
import { computed, h, inject, nextTick, onMounted, ref, shallowRef } from 'vue'
import { usePopperBackground } from '@/utils/utilBackground'
import dayjs from 'dayjs'
import updateLocale from 'dayjs/plugin/updateLocale'
import localeMap from '@/assets/languages/localeMap'

interface Props {
  modelValue?: string | number | Date | [Date, Date] | [string, string] | null
  disabled?: boolean
  clearable?: boolean
  weekStart?: number
  prefixIcon?: string
  prefixIconColor?: string
  prefixIconColorWhenActive?: string
  clearIconType?: 'fill' | 'outline' | 'line'
  type?:
    | 'year'
    | 'years'
    | 'month'
    | 'months'
    | 'date'
    | 'dates'
    | 'datetime'
    | 'week'
    | 'datetimerange'
    | 'daterange'
    | 'monthrange'
    | 'yearrange'
  rangeSeparator?: string
  loading?: boolean
  cellClassName?: (date: Date) => string
  valueFormat?: string
}

const props = withDefaults(defineProps<Props>(), {
  prefixIcon: 'calendar-mark',
  prefixIconColor: 'var(--map-base-danube-symbol-2)',
  clearIconType: 'line',
  type: 'date',
  rangeSeparator: '-'
})

const injectedLocale = inject<string>('$locale', 'en')
const elementLocale = localeMap[injectedLocale] || localeMap['en']

dayjs.extend(updateLocale)

const configureDayjsLocale = () => {
  dayjs.locale(elementLocale.name)

  if (props.weekStart !== undefined) {
    dayjs.updateLocale(dayjs.locale(), { weekStart: props.weekStart })
  }
}

configureDayjsLocale()

const emit = defineEmits(['update:modelValue', 'change', 'visible-change'])

const amDatePickerRef = ref()
const elDatePickerRef = ref()
const isOpen = ref(false)

const handleVisibleChange = (visible: boolean) => {
  isOpen.value = visible
  emit('visible-change', visible)
}

const dynamicPopperBackground = usePopperBackground(amDatePickerRef)

const prefixIconComponent = props.prefixIcon
  ? shallowRef({
      render() {
        return h(AmIcon, {
          name: props.prefixIcon,
          color: props.prefixIconColor
        })
      }
    })
  : null

const clearIconComponent = shallowRef({
  render() {
    return h(AmIcon, {
      name: 'close-circle',
      color: 'var(--map-base-danube-symbol-2)',
      type: props.clearIconType
    })
  }
})

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    const currentValue = props.modelValue

    if (Array.isArray(value) && Array.isArray(currentValue)) {
      if (value.length === currentValue.length && value.every((v, i) => v === currentValue[i])) {
        return
      }
    } else if (value === currentValue) {
      return
    }

    nextTick(() => {
      elDatePickerRef.value.blur()
    })

    emit('update:modelValue', value)
  }
})

const prefixIconColorWhenActiveComputed = computed(() => {
  return props.prefixIconColorWhenActive || props.prefixIconColor
})

onMounted(() => {})

defineExpose({
  handleOpen: () => elDatePickerRef.value?.handleOpen(),
  handleClose: () => elDatePickerRef.value?.handleClose(),
  focus: () => elDatePickerRef.value?.focus(),
  blur: () => elDatePickerRef.value?.blur()
})
</script>

<style lang="scss">
// Date Picker
.am-date-picker {
  width: 100%;
  height: 40px;

  // Open Popup
  &.is-open .am-input {
    .el-input__wrapper,
    &.el-input__wrapper {
      border-color: var(--map-brand-primary-stroke-0);
    }
  }

  // Date Editor
  .el-date-editor {
    // Input
    &.el-input {
      width: 100%;
      height: 40px;
    }
  }

  // Input
  .am-input {
    width: 100%;
    height: 40px;

    // Input Wrapper
    .el-input__wrapper,
    &.el-input__wrapper {
      display: flex;
      border-radius: 8px;
      box-shadow: none !important;
      padding: 0 12px;
      border: 1px solid var(--map-base-danube-stroke-1);
      overflow: hidden;
      background-color: transparent;
      outline: none;
      gap: 4px;
      height: 40px;
      box-sizing: border-box;
      width: 100%;
      @include transition(border-color);

      // Hover
      &:hover {
        box-shadow: none;
      }

      // Input
      input {
        padding: 0;
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 22px;
        color: var(--map-base-yankees-text-0);
        border: none;
        box-shadow: none;
        background-color: transparent;

        // Placeholder
        &::placeholder {
          color: var(--map-base-yankees-text--1);
        }
      }

      // Range Input
      .el-range-input {
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
      }

      // Icon
      .el-input__icon {
        width: 24px;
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
          }
        }
      }
    }

    // Input Inner
    .el-input__inner {
      padding-left: 0;
    }

    // Prefix
    .el-input__prefix {
      display: none;
    }

    // Range Separator
    .el-range-separator {
      color: var(--map-base-yankees-text-0);
    }
  }

  // Hover & Active
  &:hover,
  [aria-expanded='true'] {
    // Input Wrapper
    .el-input__wrapper,
    &.el-input__wrapper {
      border-color: var(--map-brand-primary-stroke-0);

      // Range Icon
      .el-range__icon svg {
        fill: v-bind(prefixIconColorWhenActiveComputed);
        stroke: v-bind(prefixIconColorWhenActiveComputed);
      }
    }
  }

  // Has Value
  .has-value {
    // Input Wrapper
    .el-input__wrapper,
    &.el-input__wrapper {
      // Range Icon
      .el-range__icon svg {
        fill: v-bind(prefixIconColorWhenActiveComputed);
        stroke: v-bind(prefixIconColorWhenActiveComputed);
      }
    }

    // Clearable
    &.is-clearable {
      // Input Wrapper
      .el-input__wrapper,
      &.el-input__wrapper {
        // Close Icon
        .el-range__close-icon--hidden {
          opacity: 1;
          visibility: visible;

          // Desktop Small & Up
          @include desktop-small-and-up {
            opacity: 0;
            visibility: hidden;
          }
        }
      }
    }
  }
}

// Date Picker Popper
.am-date-picker-popper.el-popper {
  display: flex;
  flex-direction: column;
  align-items: center;
  border: none !important;
  box-shadow:
    0px 12px 32px 4px rgba(0, 0, 0, 0.04),
    0px 8px 20px 0px rgba(0, 0, 0, 0.08) !important;
  border-radius: 4px;
  background: var(--theme-ground-level-2-foreground);

  // Level 1 Foreground
  &.level-1-foreground {
    background: var(--theme-ground-level-1-foreground);

    // Date Picker Panel
    .el-picker-panel {
      background: var(--theme-ground-level-1-foreground);
    }
  }

  // Level 2 Foreground
  &.level-2-foreground {
    background: var(--theme-ground-level-2-foreground);

    // Date Picker Panel
    .el-picker-panel {
      background: var(--theme-ground-level-2-foreground);
    }
  }

  // Date Picker Panel
  .el-picker-panel {
    border-radius: 4px;

    // Panel Body
    .el-picker-panel__body {
      // Content
      .el-picker-panel__content {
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
                text-overflow: ellipsis;
                overflow: hidden;
                white-space: nowrap;

                // RTL
                @include rtl {
                  direction: rtl;
                }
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
                  color: var(--map-brand-primary-symbol-0) !important;
                }

                // Prev & Next Month
                &.prev-month,
                &.next-month {
                  color: var(--theme-main-text--1);
                }

                // Loading
                &.is-loading {
                  opacity: 1 !important;

                  // Date Table Cell
                  .el-date-table-cell {
                    background-color: unset !important;

                    // Date Table Cell Text
                    .el-date-table-cell__text {
                      background: linear-gradient(
                        90deg,
                        var(--theme-skeleton) 25%,
                        var(--theme-skeleton-to) 37%,
                        var(--theme-skeleton) 63%
                      );
                      background-color: unset !important;
                      background-size: 400% 100%;
                      cursor: not-allowed;
                      content-visibility: hidden;
                      border-radius: 4px;
                      animation: el-skeleton-loading 1.4s ease infinite;
                    }
                  }
                }

                // Disabled
                &.disabled {
                  // Cell
                  .el-date-table-cell {
                    background: var(--theme-main-danube-o10);

                    // Cell Text
                    .el-date-table-cell__text {
                      color: var(--theme-main-text--1);
                    }
                  }
                }
              }
            }

            // Date Row
            .el-date-table__row {
              display: flex;

              // TD
              td {
                height: 36px;
                display: flex;
                justify-content: center;
                align-items: center;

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
                  height: 28px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  line-height: 36px;
                  width: 100%;

                  // Cell Text
                  .el-date-table-cell__text {
                    font-size: 12px;
                    font-style: normal;
                    font-weight: 400;
                  }
                }

                // In Range
                &.in-range {
                  // Cell
                  .el-date-table-cell {
                    background-color: var(--theme-main-brand-o10);
                  }
                }

                // Start & End Dates
                &.start-date,
                &.end-date {
                  // Cell
                  .el-date-table-cell__text {
                    background-color: var(--map-brand-primary-symbol-0);
                    color: $primitive-white;
                  }

                  // Today
                  &.today {
                    // Cell
                    .el-date-table-cell {
                      // Cell Text
                      .el-date-table-cell__text {
                        color: $primitive-white;
                      }
                    }
                  }
                }

                // Start Date
                &.start-date {
                  // Cell
                  .el-date-table-cell {
                    border-radius: 15px 0 0 15px;
                    margin-left: 5px;

                    // Mobile
                    @media only screen and (max-width: 640px) {
                      margin-left: 0 !important;
                      margin-right: 0 !important;
                    }
                  }
                }

                // End Date
                &.end-date {
                  // Cell
                  .el-date-table-cell {
                    border-radius: 0 15px 15px 0;
                    margin-right: 5px;

                    // Mobile
                    @media only screen and (max-width: 640px) {
                      margin-left: 0 !important;
                      margin-right: 0 !important;
                    }
                  }
                }

                // Both Start and End Date (same day selection)
                &.start-date.end-date {
                  // Cell
                  .el-date-table-cell {
                    border-radius: 15px;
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
                  width: 100%;
                  overflow: hidden;
                }

                // Span
                span {
                  line-height: 28px;
                  height: 28px;
                  color: var(--theme-main-text-0);
                  padding: 0 4px;
                  display: block;
                  font-size: 12px;
                  font-style: normal;
                  font-weight: 400;
                  margin: 0;
                  text-align: center;
                  border-radius: 8px;
                  text-overflow: ellipsis;
                  overflow: hidden;
                  white-space: nowrap;
                  width: 100%;
                  box-sizing: border-box;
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

  // Date Picker
  .el-date-picker {
    width: 280px;
    padding: 16px;
    box-sizing: content-box;

    // Panel Body
    .el-picker-panel__body {
      display: flex;
      flex-direction: column;

      // Header
      .el-date-picker__header {
        height: 24px;
        box-sizing: content-box;
        margin: 0;
        padding: 0 0 16px 0;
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
      }
    }
  }

  // Date Range Popper
  &.am-date-range-popper {
    @media only screen and (max-width: 640px) {
      width: calc(100% - 12px);
    }
  }

  // Date Range
  .el-date-range-picker {
    width: 625px;

    @media only screen and (max-width: 640px) {
      max-width: 625px;
      width: 100%;
      display: flex;
      flex-direction: column;
    }

    // Panel Body
    .el-picker-panel__body {
      @media only screen and (max-width: 640px) {
        width: 100%;
        min-width: unset;
        display: flex;
        flex-direction: column;
      }

      // Content
      .el-picker-panel__content {
        width: 280px;
        box-sizing: content-box;

        @media only screen and (max-width: 640px) {
          width: 100%;
          box-sizing: border-box;
        }

        // Left
        &.is-left {
          border-right: 1px solid var(--theme-divider);
          @media only screen and (max-width: 640px) {
            border: none;
          }
        }

        // Header
        .el-date-range-picker__header {
          height: 24px;
          box-sizing: content-box;
          padding-bottom: 16px;

          // Label
          .el-date-range-picker__header-label {
            font-size: 16px;
            font-style: normal;
            font-weight: 500;
            padding: 0 2px;
            line-height: 24px;
            color: var(--theme-main-text-0);

            // Hover
            &:hover {
              color: var(--map-brand-primary-symbol-0);
            }
          }

          // Prev & Next Button
          .el-picker-panel__icon-btn {
            line-height: 24px;
            width: 24px;
            height: 24px;
            padding: 0;
            margin: 0;
            display: flex;
            border-radius: 4px;
            text-align: center;
            align-items: center;
            justify-content: center;

            // RTL
            @include rtl {
              &[class*='arrow-right'] {
                float: left;
              }

              &[class*='arrow-left'] {
                float: right;
              }
            }

            // Icon
            i {
              display: none;
            }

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

            // Previous Year
            &.d-arrow-left:before {
              content: '\e904';

              // RTL
              @include rtl {
                content: '\e905';
              }
            }

            // Previous Month
            &.arrow-left:before {
              content: '\e902';

              // RTL
              @include rtl {
                content: '\e903';
              }
            }

            // Next Year
            &.d-arrow-right:before {
              content: '\e905';

              // RTL
              @include rtl {
                content: '\e904';
              }
            }

            // Next Month
            &.arrow-right:before {
              content: '\e903';

              // RTL
              @include rtl {
                content: '\e902';
              }
            }
          }
        }

        // Table cell
        .el-date-table-cell {
          &__text {
            @media only screen and (max-width: 640px) {
              width: calc(100% - 5px);
              border-radius: 12px;
            }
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
