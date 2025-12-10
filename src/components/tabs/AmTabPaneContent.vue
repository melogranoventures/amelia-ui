<template>
  <div class="am-tab-pane-content">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
// Tab Pane Content
.am-tab-pane-content {
  display: flex;
  flex-direction: column;
  gap: 16px;

  // Tablet & Up
  @include tablet-and-up {
    gap: 24px;
  }
}
</style>
