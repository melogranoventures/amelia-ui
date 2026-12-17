<template>
  <ElPagination
    class="am-pagination"
    v-model:page-size="pageSize"
    :pager-count="5"
    :page-sizes="pageSizes"
    layout="total, sizes, prev, pager, next, jumper"
    v-bind="{ ...$props, ...$attrs }"
    @current-change="handleCurrentChange"
  />
</template>

<script setup lang="ts">
import { computed, inject, provide, ref } from 'vue'
import { localeContextKey } from 'element-plus'
import en from 'element-plus/es/locale/lang/en'

type Translate = (key: string, params?: Record<string, unknown>) => string

type ScrollRef = HTMLElement | { $el?: HTMLElement } | null

type Props = {
  total: number
  background?: boolean
  pageSizes?: number[]
  scrollRef?: ScrollRef
}

const props = withDefaults(defineProps<Props>(), {
  total: 0,
  background: false,
  scrollRef: null
})

// Element Plus reads the pagination labels ("Total 10", "Go to", "/page" and the button names
// for screen readers) from its locale. With an injected $t, provide this pagination a locale whose
// labels come from the red_pagination_* keys; an untranslated key keeps the Element Plus label.
// Element Plus fills {total} and {pager} itself, so they pass through $t unchanged.
const t = inject<Translate | null>('$t', null)

if (t) {
  const outerLocale = inject(localeContextKey, ref())

  const label = (key: string, fallback: string, params?: Record<string, string>) => {
    const translated = t(key, params)

    return translated && translated !== key ? translated : fallback
  }

  provide(
    localeContextKey,
    computed(() => {
      const locale = outerLocale.value || en
      const defaults = (locale.el.pagination ?? en.el.pagination) as typeof en.el.pagination

      return {
        ...locale,
        el: {
          ...locale.el,
          pagination: {
            ...defaults,
            goto: label('red_pagination_goto', defaults.goto),
            pagesize: label('red_pagination_pagesize', defaults.pagesize),
            total: label('red_pagination_total', defaults.total, { total: '{total}' }),
            page: label('red_pagination_page', defaults.page),
            prev: label('red_pagination_prev', defaults.prev),
            next: label('red_pagination_next', defaults.next),
            currentPage: label('red_pagination_current_page', defaults.currentPage, {
              pager: '{pager}'
            }),
            prevPages: label('red_pagination_prev_pages', defaults.prevPages, { pager: '{pager}' }),
            nextPages: label('red_pagination_next_pages', defaults.nextPages, { pager: '{pager}' })
          }
        }
      }
    })
  )
}

const pageSize = ref(10)

const handleCurrentChange = () => {
  const scrollRef = props.scrollRef

  if (scrollRef && '$el' in scrollRef && scrollRef.$el) {
    scrollRef.$el.scrollIntoView({ behavior: 'smooth' })
  } else if (scrollRef instanceof HTMLElement) {
    scrollRef.scrollIntoView({ behavior: 'smooth' })
  } else {
    window.scrollTo(0, 0)
  }
}
</script>

<style lang="scss">
// Pagination
.am-pagination {
  flex-wrap: wrap;
  row-gap: 16px;
  justify-content: center;

  // Element Pagination
  &.el-pagination {
    // Total & Go To
    .el-pagination__total,
    .el-pagination__goto {
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 21px;
      color: var(--theme-main-text-0);
    }

    // Go To
    .el-pagination__goto {
      @include flipProperty('margin-right', 'margin-left', 8px);
    }

    // Total
    .el-pagination__total {
      flex-basis: calc(50% - 8px);
      order: 2;
      @include flipProperty('margin-left', 'margin-right', 8px !important);

      // Tablet & Up
      @include tablet-and-up {
        flex-basis: auto;
        order: 1;
        @include flipProperty('margin-left', 'margin-right', 0 !important);
      }

      // Disabled
      &[disabled='true'] {
        color: var(--theme-main-text--2);
      }
    }

    // Sizes
    .el-pagination__sizes {
      display: none;
      @include flipProperty('margin-left', 'margin-right', 16px);

      // Tablet & Up
      @include tablet-and-up {
        display: flex;
        order: 2;
      }

      // Select
      .el-select {
        // Select Wrapper
        .el-select__wrapper {
          background: none;
          border: 1px solid var(--map-base-danube-stroke-0);
          box-shadow: none;

          // Hover
          &:hover {
            border-color: var(--map-base-danube-symbol-1);
          }

          // Focus
          &.is-focused {
            border-color: var(--map-brand-primary-symbol-0);
          }

          // Disabled
          &.is-disabled {
            cursor: not-allowed;
            opacity: 0.5;
            background: var(--map-base-danube-fill--3);
          }

          // Selection
          .el-select__selection {
            // Selected Item
            .el-select__selected-item {
              color: var(--theme-main-text-0);
              font-size: 14px;
              font-style: normal;
              font-weight: 400;
              line-height: 19px;
            }

            // Placeholder
            .el-select__placeholder {
              text-align: left;

              // RTL
              @include rtl {
                text-align: right;
              }
            }
          }

          // Suffix
          .el-select__suffix {
            // Arrow Icon
            i.el-select__caret {
              // Before
              &:before {
                display: flex;
                justify-content: center;
                font-family: 'icomoon', serif;
                font-style: normal;
                color: var(--map-base-danube-symbol-2);
                font-size: 22px;
                content: '\e906';
              }

              // Element Icon
              svg {
                display: none;
              }
            }
          }
        }
      }
    }

    // Editor
    .el-pagination__editor {
      // Input Wrapper
      .el-input__wrapper {
        background: none;
        border: 1px solid var(--map-base-danube-stroke-0);
        box-shadow: none;
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 19px;
        height: 32px;
        box-sizing: border-box;

        // Hover
        &:hover {
          border-color: var(--map-base-danube-symbol-1);
        }

        // Focus
        &.is-focus {
          border-color: var(--map-brand-primary-symbol-0);
        }

        // Input
        input {
          color: var(--theme-main-text-0);
          -webkit-text-fill-color: unset;
          padding: 0;
          line-height: inherit;
          min-height: inherit;
          box-shadow: none;
          border-radius: 0;
          border: 0;
          background-color: unset;
        }
      }

      // Disabled
      &.is-disabled {
        // Input Wrapper
        .el-input__wrapper {
          cursor: not-allowed;
          opacity: 0.5;
          background: var(--map-base-danube-fill--3);
        }
      }
    }

    // Classifier
    .el-pagination__classifier {
      display: none;
    }

    // Jump
    .el-pagination__jump {
      order: 1;
      flex-basis: calc(50% - 8px);
      justify-content: flex-end;
      @include flipProperty('margin-left', 'margin-right', 0);
      @include flipProperty('margin-right', 'margin-left', 8px !important);

      // Tablet & Up
      @include tablet-and-up {
        flex-basis: auto;
        order: 6;
        @include flipProperty('margin-right', 'margin-left', 0 !important);
        @include flipProperty('margin-left', 'margin-right', 16px);
      }

      // Disabled
      &[disabled='true'] {
        // Go To
        .el-pagination__goto {
          color: var(--theme-main-text--2);
        }
      }
    }

    // Previous Button, Next Button
    .btn-prev,
    .btn-next {
      height: 32px;
      width: 32px;
      padding: 0;
      border-radius: 4px;
      background: none;
      -webkit-tap-highlight-color: transparent;

      // Element Icon
      i {
        display: none;
      }

      // Before
      &:before {
        display: flex;
        justify-content: center;
        font-family: 'icomoon', serif;
        font-style: normal;
        color: var(--map-base-danube-symbol-2);
        font-size: 20px;
      }

      // Disabled
      &:disabled {
        opacity: 0.5;

        // Before
        &:before {
          opacity: 0.5;
        }
      }

      // Hover
      &:hover:not(:disabled) {
        // Before
        &:before {
          color: var(--map-brand-primary-symbol-0);
        }
      }

      // Focus Visible
      &:focus-visible {
        box-shadow: 0 0 0 4px var(--theme-main-danube-o40);
        outline: none;
      }
    }

    // Previous Button
    .btn-prev {
      order: 3;
      @include flipProperty('margin-left', 'margin-right', 0);
      @include flipProperty('margin-right', 'margin-left', 0);

      // Tablet & Up
      @include tablet-and-up {
        @include flipProperty('margin-left', 'margin-right', auto);
      }

      // Before
      &:before {
        content: '\e902';

        // RTL
        @include rtl {
          content: '\e903';
        }
      }
    }

    // Next Button
    .btn-next {
      order: 5;

      // Before
      &:before {
        content: '\e903';

        // RTL
        @include rtl {
          content: '\e902';
        }
      }
    }

    // Element Pager
    .el-pager {
      display: flex;
      order: 4;

      // List Item
      li {
        height: 32px;
        width: 32px;
        border-radius: 4px;
        color: var(--map-base-yankees-text-0);
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: normal;
        position: relative;
        background: none;
        -webkit-tap-highlight-color: transparent;
        margin-bottom: 0;

        // Active
        &.is-active:not(.is-disabled) {
          color: var(--map-brand-primary-symbol-0);
          font-weight: 500;

          // Focus Visible
          &:focus-visible {
            box-shadow: 0 0 0 4px var(--theme-main-brand-o40);
          }
        }

        // Focus Visible
        &:focus-visible {
          box-shadow: 0 0 0 4px var(--theme-main-danube-o40);
          outline: none;
        }

        // Disabled
        &.is-disabled {
          opacity: 0.5;

          // More
          &.more {
            // Before
            &:before {
              opacity: 0.5;
            }
          }
        }

        // Hover
        &:hover:not(:disabled):not(.is-active):not(.is-disabled) {
          color: var(--map-brand-primary-symbol-0);
        }

        // More
        &.more {
          // SVG
          svg {
            display: none;
          }

          // Before
          &:before {
            display: flex;
            justify-content: center;
            font-family: 'icomoon', serif;
            font-style: normal;
            color: var(--map-base-danube-symbol-2);
            font-size: 22px;
            content: '\e901';
          }

          // Hover
          &:hover:not(.is-disabled) {
            // Previous
            &.btn-quickprev {
              // Before
              &:before {
                color: var(--map-brand-primary-symbol-0);
                font-size: 18px;
                content: '\e904';
              }
            }

            // Next
            &.btn-quicknext {
              // Before
              &:before {
                color: var(--map-brand-primary-symbol-0);
                font-size: 18px;
                content: '\e905';
              }
            }
          }
        }
      }
    }

    // With Background
    &.is-background {
      gap: 8px;

      // Previous Button, Next Button
      .btn-prev,
      .btn-next {
        background: var(--map-base-danube-fill--3);
        margin: 0;

        // Hover
        &:hover:not(:disabled) {
          // Before
          &:before {
            color: var(--map-brand-primary-symbol-0);
          }
        }
      }

      // Previous Button
      .btn-prev {
        // Tablet & Up
        @include tablet-and-up {
          @include flipProperty('margin-left', 'margin-right', auto);
        }
      }

      // Element Pager
      .el-pager {
        gap: 8px;

        // List Item
        li {
          background: var(--map-base-danube-fill--3);
          margin: 0;

          // Active
          &.is-active {
            background: var(--map-brand-primary-fill-0);
            color: $primitive-white;
            font-weight: 500;
          }

          // Hover
          &:hover:not(:disabled):not(.is-active):not(.is-disabled) {
            color: var(--map-brand-primary-symbol-0);
          }
        }
      }
    }
  }
}
</style>
