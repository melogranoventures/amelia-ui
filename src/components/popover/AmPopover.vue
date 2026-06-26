<template>
  <div ref="popoverContainerRef" class="am-popover">
    <ElPopover
      ref="elPopoverRef"
      v-bind="{ ...$props, ...$attrs }"
      :placement="rtlAwarePlacement"
      :popper-class="
        `am-popover-popper ${dynamicPopperBackground}` +
        (props.isWithScrollbar ? ' is-with-scrollbar' : '') +
        (props.popperClass ? ' ' + props.popperClass : '')
      "
      @show="$emit('show')"
    >
      <template v-if="$slots.reference" #reference>
        <div ref="referenceSlotRef">
          <slot name="reference" />
        </div>
      </template>
      <template v-if="$slots.default && props.isWithScrollbar">
        <AmScrollbar>
          <div class="am-popover__content">
            <slot />
          </div>
        </AmScrollbar>
      </template>
      <slot v-else />
    </ElPopover>
  </div>
</template>

<script setup lang="ts">
import { ref, type Ref, computed, useSlots } from 'vue'
import { ElPopover } from 'element-plus/es/components/popover/index.mjs'
import AmScrollbar from '../scrollbar/AmScrollbar.vue'
import { usePopperBackground } from '@/utils/utilBackground'

type Placement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end'

interface Props {
  popperClass?: string
  popperBackground?: 'level-2-foreground' | 'level-1-foreground' | null
  isWithScrollbar?: boolean
  virtualRef?:
    | Ref<globalThis.HTMLElement | null>
    | globalThis.HTMLElement
    | { $el: globalThis.HTMLElement }
    | null
  virtualTriggering?: boolean
  placement?: Placement
}

const props = withDefaults(defineProps<Props>(), {
  popperClass: undefined,
  isWithScrollbar: true,
  virtualRef: undefined,
  virtualTriggering: false,
  popperBackground: null,
  placement: 'bottom'
})

/**
 * Get document direction (ltr or rtl)
 */
const getDirection = (): string => {
  return globalThis.document?.documentElement.getAttribute('dir') || 'ltr'
}

/**
 * Flip placement for RTL languages
 * Swaps start/end and left/right positions
 */
const flipPlacementForRtl = (placement: Placement): Placement => {
  const flipMap: Record<string, Placement> = {
    'top-start': 'top-end',
    'top-end': 'top-start',
    'bottom-start': 'bottom-end',
    'bottom-end': 'bottom-start',
    left: 'right',
    'left-start': 'right-start',
    'left-end': 'right-end',
    right: 'left',
    'right-start': 'left-start',
    'right-end': 'left-end'
  }

  return flipMap[placement] || placement
}

/**
 * Computed placement that automatically adjusts for RTL
 */
const rtlAwarePlacement = computed((): Placement => {
  if (getDirection() === 'rtl') {
    return flipPlacementForRtl(props.placement)
  }

  return props.placement
})

const elPopoverRef: Ref<typeof ElPopover> = ref()
const popoverContainerRef = ref<globalThis.HTMLElement | null>(null)
const referenceSlotRef = ref<globalThis.HTMLElement | null>(null)

// Use the reference slot content for background detection, with fallbacks
const slots = useSlots()
const dynamicPopperBackground = computed(() => {
  if (props.popperBackground) {
    return props.popperBackground
  }

  // Priority: 1. Reference slot, 2. Virtual ref, 3. Container fallback
  let targetRef

  if (slots.reference) {
    // Use reference slot content
    targetRef = referenceSlotRef
  } else if (props.virtualRef) {
    // Use virtual ref when provided - resolve the element and get its parent
    let element: globalThis.HTMLElement | null = null

    if (props.virtualRef && typeof props.virtualRef === 'object' && '$el' in props.virtualRef) {
      element = (props.virtualRef as { $el: globalThis.HTMLElement }).$el
    }
    // Handle direct HTMLElement
    else if (props.virtualRef instanceof globalThis.HTMLElement) {
      element = props.virtualRef
    }

    // Get the parent element instead of the target element itself
    const parentElement = element?.parentElement || element
    targetRef = ref(parentElement)
  } else {
    // Fallback to container
    targetRef = popoverContainerRef
  }

  return usePopperBackground(targetRef).value
})

const hide = () => {
  elPopoverRef.value?.hide()
}

defineExpose({
  hide
})
</script>

<style lang="scss">
// Popover Popper
.am-popover-popper {
  // Element Popper
  &.el-popper {
    box-shadow: var(--shadow-300);
    border-radius: 8px;
    border: none;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 16px;
    padding: 12px;
    background: var(--theme-bw);
    display: flex;
    gap: 4px;
    flex-direction: column;
    color: var(--map-base-yankees-text--1);
    border: none !important;

    // With Scrollbar
    &.is-with-scrollbar {
      max-height: 280px;

      // Desktop Large
      @include desktop-large {
        max-height: 320px;
      }

      // Content
      .am-popover__content {
        max-height: 280px;

        // Desktop Large
        @include desktop-large {
          max-height: 320px;
        }
      }
    }

    // Level 2 Background
    &.level-2-background {
      background: var(--theme-ground-level-2-background);

      // Arrow
      .el-popper__arrow::before {
        background: var(--theme-ground-level-2-background);
        border-color: var(--theme-ground-level-2-background);
      }
    }

    // Level 1 Foreground
    &.level-1-foreground {
      background: var(--theme-ground-level-1-foreground);

      // Arrow
      .el-popper__arrow::before {
        background: var(--theme-ground-level-1-foreground);
        border-color: var(--theme-ground-level-1-foreground);
      }
    }

    // Level 2 Foreground
    &.level-2-foreground {
      background: var(--theme-ground-level-2-foreground);

      // Arrow
      .el-popper__arrow::before {
        background: var(--theme-ground-level-2-foreground);
        border-color: var(--theme-ground-level-2-foreground);
      }
    }

    // Title
    .el-popover__title {
      font-size: 12px;
      font-style: normal;
      font-weight: 500;
      line-height: 16px;
      margin-bottom: 0;
      color: var(--map-base-yankees-text-0);
    }
  }
}
</style>
