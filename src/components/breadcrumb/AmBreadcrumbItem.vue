<template>
  <ElBreadcrumbItem :class="computedClass" v-bind="attrsWithoutClass">
    <slot />
  </ElBreadcrumbItem>
</template>

<script setup lang="ts">
import { useAttrs, computed } from 'vue'

defineOptions({
  inheritAttrs: false
})

const attrs = useAttrs()

// Compute classes without duplication
const computedClass = computed(() => {
  const classes: string[] = ['am-breadcrumb-item', 'medium-20']

  if (attrs.class) {
    if (typeof attrs.class === 'string') {
      classes.push(...attrs.class.split(' ').filter(Boolean))
    } else if (Array.isArray(attrs.class)) {
      classes.push(...attrs.class.filter((c): c is string => typeof c === 'string'))
    }
  }

  return classes
})

// Separate class from other attributes to avoid duplication
const attrsWithoutClass = computed(() => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { class: _class, ...rest } = attrs
  return rest
})
</script>

<style lang="scss">
// Breadcrumb Item
.am-breadcrumb-item {
  // Element Breadcrumb Item
  &.el-breadcrumb__item {
    // Inner
    .el-breadcrumb__inner {
      border-radius: 8px;
      padding: 6px 8px;
      color: var(--map-base-yankees-text-0);
      font-weight: 500;
      cursor: text;

      // Hover
      &:hover {
        font-weight: 500;
      }

      // Focus Within
      &:focus-within:not(:active) {
        box-shadow: 0 0 0 4px var(--theme-main-brand-o40);
      }

      // Anchor
      a {
        color: var(--map-base-yankees-text-0);
        font-weight: 500;

        // Focus
        &:focus {
          box-shadow: none;
        }
      }

      // Link
      &.is-link {
        // Hover
        &:hover {
          cursor: pointer;
          user-select: none;
          background-color: var(--theme-hover);
        }
      }
    }

    // Link
    &.is-link {
      // Role Link
      [role='link'] {
        &:hover {
          cursor: pointer;
          user-select: none;
          background-color: var(--theme-hover);
        }
      }
    }

    // Separator
    .el-breadcrumb__separator {
      margin: 0;
      width: 24px;

      // Before
      &:before {
        display: flex;
        justify-content: center;
        font-family: 'icomoon', serif;
        color: var(--map-base-danube-symbol-2);
        content: '\e903';
        font-weight: 400;

        // RTL
        @include rtl {
          content: '\e902';
        }
      }
    }
  }

  // Last of Type
  &:last-of-type {
    // Inner
    .el-breadcrumb__inner {
      color: var(--map-brand-primary-symbol-1);

      // Hover
      &:hover {
        color: var(--map-brand-primary-symbol-1);
      }
    }
  }
}
</style>
