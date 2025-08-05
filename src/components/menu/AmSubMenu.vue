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
            :class="[!isMobile ? 'regular-16' : 'medium-14']"
          >
            <slot v-if="$slots.title" name="title" />
          </span>

          <!-- Collapse Button -->
          <AmButtonOption
            class="am-sub-menu__title__collapse-button"
            type="ghost"
            icon-start-type="outline"
            icon-start="arrow-down"
            icon-start-category="arrows"
            size="xxs"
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
import type { IconCategory } from '@/types/icon-types'
import utilResponsive from '@/utils/utilResponsive.ts'


const { isMobile } = utilResponsive()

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
</script>

<style lang="scss">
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
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
        background: transparent;

        &:hover {
          background: transparent;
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
        border-radius: 4px;
        background: transparent;

        &:hover {
          background: var(--theme-main-brand-o5);
        }
      }

      .el-menu {
        margin: 8px 0 8px 20px;
        padding-left: 20px;
        border-left: 2px solid var(--theme-divider);
        background: transparent;

        .am-menu-item:not(:first-child) {
          margin-top: 8px;
        }
      }
    }
  }
}
</style>
