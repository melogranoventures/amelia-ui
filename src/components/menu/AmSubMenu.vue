<template>
  <div class="am-sub-menu-wrapper">
    <ElSubMenu
      class="am-sub-menu"
      v-bind="{ ...$props, ...$attrs }"
    >
      <template #title>
        <AmIcon
          color="var(--map-base-danube-fill-3)"
          :name="props.iconName"
          :category="props.iconCategory"
        />

        <div class="am-sub-menu__title">
          <span
            class="am-sub-menu__title__label"
            :class="!isMobile || hasForceDesktop ? 'regular-16' : 'medium-14'"
          >
            <slot v-if="$slots.title" name="title" />
          </span>

          <!-- Collapse Button -->
          <AmIcon
            class="am-sub-menu__title__collapse-button"
            type="outline"
            name="arrow-down"
            category="arrows"
            color="var(--theme-main-text-0)"
            :size="isDesktopLarge || hasForceDesktop ? 's' : 'xs'"
            :outer-size="isDesktopLarge || hasForceDesktop ? '24px' : '13px'"
            prevent-blur
          />
          <!-- /Collapse Button -->
        </div>
      </template>
      <slot />
    </ElSubMenu>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { IconCategory } from '@/types/icon-types'
import AmIcon from '@/components/icon/AmIcon.vue'

import utilResponsive from '@/utils/utilResponsive.ts'

const { isMobile, isDesktopLarge } = utilResponsive()

type Props = {
  index: string
  title?: string
  iconColor?: string
  iconName?: string
  iconCategory?: IconCategory
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  iconCategory: 'global'
})

const hasForceDesktop = ref(false)

onMounted(() => {
  const menuWrapper = document.querySelector('.am-menu-wrapper')
  hasForceDesktop.value = menuWrapper?.classList.contains('am-force-desktop') || false
})
</script>

<style lang="scss">
.am-menu-wrapper {
  // Menu Wrapper
  .am-sub-menu-wrapper {
    // Sub Menu
    .am-sub-menu {
      width: 100%;

      // Element Sub Menu
      &.el-sub-menu {
        border-radius: 4px;
        margin: 0;

        .el-icon {
          display: none;
        }


        // Sub Menu Title
        .am-sub-menu__title {
          gap: 8px;
          flex: 1;
          display: flex;
          align-items: center;
          background: transparent;

          &:hover {
            background: transparent;
          }

          &__label {
            display: none;

            @include desktop-large {
              display: block;
            }
          }

          &__collapse-button {
            margin-left: auto;
          }
        }

        &.is-opened {
          .am-sub-menu__title__collapse-button {
            transform: rotate(180deg);
          }
        }

        // Title
        .el-sub-menu__title {
          padding: 12px;
          height: 48px;
          gap: 2px;
          border-radius: 4px;
          background: transparent;

          @include desktop-large {
            gap: 8px;
          }

          &:hover {
            background: var(--theme-main-brand-o5);
          }
        }

        .el-menu {
          background: transparent;
          border: 0;
          margin-top: 8px;
          padding: 0;

          @include desktop-large {
            border-left: 2px solid var(--theme-divider);
            margin: 8px 0 8px 20px;
            padding-left: 20px;
          }

          .am-menu-item:not(:first-child) {
            margin-top: 8px;
          }
        }
      }
    }
  }

  &:is(.am-force-desktop) {
    .am-sub-menu-wrapper {
      .am-sub-menu {
        &.el-sub-menu {
          .am-sub-menu__title {
            &__label {
              display: block;
            }
          }

          .el-sub-menu__title {
            gap: 8px;
          }

          .el-menu {
            border-left: 2px solid var(--theme-divider);
            margin: 8px 0 8px 20px;
            padding-left: 20px;
          }
        }
      }
    }
  }
}
</style>
