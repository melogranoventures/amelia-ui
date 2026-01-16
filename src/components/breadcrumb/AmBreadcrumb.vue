<template>
  <ElBreadcrumb class="am-breadcrumb" v-bind="{ ...$props, ...$attrs }" :separator="''">
    <slot />
  </ElBreadcrumb>
</template>

<style lang="scss">
// Breadcrumb
.am-breadcrumb {
  // Element Breadcrumb
  &.el-breadcrumb {
    display: flex;
  }
}
</style>
