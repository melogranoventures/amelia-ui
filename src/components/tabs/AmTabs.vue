<template>
  <ElTabs
    ref="tabsRef"
    class="am-tabs"
    :class="{
      'am-card-mode': props.type === 'card',
      'am-standard-mode': props.type === '',
      'am-full-width': props.fullWidth
    }"
    v-bind="$attrs"
    :type="props.type"
  >
    <slot />
  </ElTabs>
</template>

<script setup lang="ts">
import type { TabsInstance } from 'element-plus'
import { nextTick, onBeforeUnmount, onMounted, onUpdated, shallowRef, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    type?: 'card' | 'border-card' | ''
    fullWidth?: boolean
  }>(),
  {
    type: 'card',
    fullWidth: false
  }
)

const tabsRef = shallowRef<TabsInstance>()

watch(
  () => tabsRef.value?.currentName,
  () => scheduleActiveTabVisibility(),
  { flush: 'post' }
)

onMounted(() => {
  const element = tabsRef.value?.$el as HTMLElement | undefined
  if (!element) return

  resizeObserver = new ResizeObserver(scheduleActiveTabVisibility)
  for (const target of [
    element,
    ...element.querySelectorAll('.el-tabs__nav-wrap, .el-tabs__nav')
  ]) {
    // Arrow gutters change the content box while scrolling; only outer resizes
    // should reveal the active tab again.
    resizeObserver.observe(target, { box: 'border-box' })
  }
  const navigation = element.querySelector('.el-tabs__nav-wrap')
  if (navigation) {
    mutationObserver = new MutationObserver((records) => {
      const layoutChanged = records.some(
        (record) =>
          record.type !== 'attributes' ||
          record.target === navigation ||
          (record.target instanceof Element && record.target.matches('.el-tabs__item'))
      )
      if (layoutChanged) scheduleActiveTabVisibility()
    })
    // Overflow controls and active tabs can render after the first resize measurement.
    // Ignore transforms and arrow disabled classes so manual navigation never snaps back.
    mutationObserver.observe(navigation, {
      attributes: true,
      attributeFilter: ['class'],
      childList: true,
      characterData: true,
      subtree: true
    })
  }
  scheduleActiveTabVisibility()
})

onUpdated(() => scheduleActiveTabVisibility())

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  mutationObserver?.disconnect()
  if (animationFrame) cancelAnimationFrame(animationFrame)
})

let resizeObserver: ResizeObserver | undefined
let mutationObserver: MutationObserver | undefined
let animationFrame = 0

// Element Plus measures overflow after mounting. Reveal again after those measurements,
// and after fonts, responsive widths, or dynamically supplied labels change their size.
const scheduleActiveTabVisibility = () => {
  if (animationFrame) cancelAnimationFrame(animationFrame)
  // Let Element Plus finish its own resize frame before measuring the new viewport.
  animationFrame = requestAnimationFrame(() => {
    animationFrame = requestAnimationFrame(revealActiveTab)
  })
}

const revealActiveTab = async () => {
  animationFrame = 0
  await nextTick()
  const element = tabsRef.value?.$el as HTMLElement | undefined
  const navigation = element?.querySelector<HTMLElement>('.el-tabs__nav')
  const wrapper = element?.querySelector('.el-tabs__nav-wrap')
  if (!element || !navigation || !wrapper) return

  const overflows = navigation.getBoundingClientRect().width > wrapper.getBoundingClientRect().width
  element.style.setProperty('--am-tabs-scroll-inset', overflows ? '48px' : '0px')
  if (!overflows) return

  // Its scroll API compares the current rect to the target offset. Settle an existing
  // transform first so a second measurement cannot overshoot a transition in flight.
  element.classList.add('am-revealing-active-tab')
  navigation.getBoundingClientRect()
  // Revealing an end tab can hide an arrow and resize the available viewport.
  // Measure once more after those classes and gutters have settled.
  for (let pass = 0; pass < 2; pass++) {
    await tabsRef.value?.tabNavRef?.scrollToActiveTab()
    await nextTick()
    navigation.getBoundingClientRect()
  }
  element.classList.remove('am-revealing-active-tab')
}
</script>

<style lang="scss">
// Tabs
.am-tabs {
  flex: 1;

  // Keep measurements stable while Element Plus updates the navigation transform.
  &.am-revealing-active-tab .el-tabs__nav {
    transition: none;
  }

  // Header
  .el-tabs__header {
    height: unset;
  }

  // Standard Mode
  &.am-standard-mode {
    overflow: auto;

    // Header
    .el-tabs__header {
      margin-bottom: 16px;
      flex: 0 1 auto;
      width: fit-content;

      // After
      .el-tabs__nav-wrap::after {
        background: var(--map-base-danube-stroke--2);
        height: 1px;
      }

      .el-tabs__active-bar {
        height: 3px;
        background-color: var(--map-brand-primary-fill-0);
      }

      // Item
      .el-tabs__item {
        height: 48px;
        font-size: 14px;
        padding: 0;
        line-height: 20px;
        font-weight: 500;
        color: var(--map-base-danube-symbol-2);

        // Hover
        &:hover {
          color: var(--map-brand-primary-symbol-0);
        }
      }
    }

    // Full Width
    &.am-full-width {
      overflow: visible;

      .el-tabs__header,
      .el-tabs__nav-wrap,
      .el-tabs__nav-scroll,
      .el-tabs__nav {
        width: 100%;
      }

      .el-tabs__header,
      .el-tabs__nav-wrap,
      .el-tabs__nav-scroll,
      .el-tabs__nav {
        height: 48px;
      }

      .el-tabs__nav {
        display: flex;
        float: none;
      }

      .el-tabs__active-bar {
        display: none;
      }

      .el-tabs__item {
        position: relative;
        display: flex;
        flex: 1;
        align-items: center;
        justify-content: center;

        // Active
        &.is-active {
          color: var(--map-brand-primary-symbol-0);

          &::after {
            content: '';
            position: absolute;
            right: 18px;
            bottom: 0;
            left: 18px;
            height: 3px;
            border-radius: 100px 100px 0 0;
            background: var(--map-brand-primary-fill-0);
          }
        }
      }
    }
  }

  // Card Mode
  &.am-card-mode {
    // Tabs Card
    &.el-tabs {
      // Header
      .el-tabs__header {
        border-bottom: none;
        margin-left: -2px;
        margin-bottom: 0;

        // Keep overflow measurements aligned with the actual tab edges.
        &:has(.el-tabs__nav-wrap.is-scrollable) {
          margin-left: 0;
        }

        // Tabs Nav
        .el-tabs__nav {
          display: flex;
          gap: 8px;
          border: none;
          margin-left: 2px;

          // RTL
          @include rtl {
            float: right;
          }

          // Wrap
          &-wrap {
            margin-bottom: 0px;

            // After
            &::after {
              content: none;
            }

            // Scrollable
            &.is-scrollable {
              // Reserve the arrow region so the active tab is never hidden beneath it.
              padding: 0 var(--am-tabs-scroll-inset, 0px);

              .el-tabs__nav {
                margin-left: 0;
              }

              // At either end, let the tabs reach the edge without a blank arrow gutter.
              &:has(> .el-tabs__nav-prev.is-disabled) {
                padding-left: 0;
              }

              &:has(> .el-tabs__nav-next.is-disabled) {
                padding-right: 0;
              }
            }
          }

          // Active Bar
          .el-tabs__active-bar {
            height: 0;
            display: none;
          }

          // Item
          .el-tabs__item {
            border: none;
            font-size: 16px;
            font-style: normal;
            font-weight: 500;
            color: var(--map-base-yankees-text--1);
            display: flex;
            line-height: 22px;
            height: 40px;
            padding: 8px 0;
            justify-content: center;
            align-items: center;
            border-radius: 8px 8px 0 0;
            background: var(--theme-main-danube-o5);

            // Hover
            &:hover {
              background:
                linear-gradient(0deg, var(--theme-hover) 0%, var(--theme-hover) 100%),
                var(--theme-main-danube-o5);
            }

            // Active
            &.is-active {
              background: var(--theme-ground-level-1-foreground);
              color: var(--map-base-yankees-text-0);
              box-shadow: var(--shadow-sheet);

              // Curved Lines Base
              &::before,
              &::after {
                content: '';
                position: absolute;
                bottom: 0px;
                width: 16px;
                height: 16px;
                background-color: transparent;
                border-radius: 50%;
              }

              // Before (Left Curve)
              &::before {
                box-shadow: 8px 8px 0 var(--theme-ground-level-1-foreground);
                @include flipProperty('left', 'right', -16px);

                // RTL
                @include rtl {
                  box-shadow: -8px 8px 0 var(--theme-ground-level-1-foreground);
                }
              }

              // After (Right Curve)
              &::after {
                box-shadow: -8px 8px 0 var(--theme-ground-level-1-foreground);
                @include flipProperty('right', 'left', -16px);

                // RTL
                @include rtl {
                  box-shadow: 8px 8px 0 var(--theme-ground-level-1-foreground);
                }
              }

              // First Tab - Only Right Curve
              &:first-child {
                &::before {
                  display: none;
                }
              }

              // Last Tab - Only Left Curve
              &:last-child {
                &::after {
                  display: none;
                }
              }

              // Single Tab - No Curves
              &:first-child:last-child {
                &::before,
                &::after {
                  display: none;
                }
              }
            }
          }
        }

        // Next And Prev
        .el-tabs__nav-next,
        .el-tabs__nav-prev {
          width: 48px;
          line-height: 42px;
          display: flex;
          z-index: 3;

          // Icon
          i {
            display: none;
          }

          // Before
          &:before {
            display: flex;
            justify-content: center;
            font-family: 'icomoon', serif;
            color: var(--map-base-danube-symbol-2);
            padding: 0 8px;
            font-weight: 400;
            font-size: 24px;
          }

          // Disabled
          &.is-disabled {
            visibility: hidden;
            pointer-events: none;
          }
        }

        // Next
        .el-tabs__nav-next {
          background: linear-gradient(
            to left,
            var(--theme-ground-level-1-foreground) 40px,
            transparent
          );

          // Before
          &:before {
            content: '\e903';
          }
        }

        // Prev
        .el-tabs__nav-prev {
          background: linear-gradient(
            to right,
            var(--theme-ground-level-1-foreground) 40px,
            transparent
          );

          // Before
          &:before {
            content: '\e902';
          }
        }
      }

      // Content
      .el-tabs__content {
        overflow: initial;
        display: flex;

        // Tablet & Up
        @include tablet-and-up {
          display: block;
        }
      }

      // Top Tabs
      &.el-tabs--top {
        // Header
        .el-tabs__header {
          // Item
          .el-tabs__item {
            // No special rules needed - handled by first-child/last-child logic above
          }
        }
      }
    }
  }
}
</style>
