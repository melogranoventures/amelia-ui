<template>
  <ElDropdownMenu class="am-dropdown-menu" :visible-arrow="false" v-bind="$props">
    <slot />
  </ElDropdownMenu>
</template>

<style scoped lang="scss">
// Dropdown Menu
.am-dropdown-menu {
  border: none;
  background: var(--theme-ground-level-2-foreground);
  padding: 8px 0px;
  gap: 0;
  display: flex;
  flex-direction: column;
}
</style>
