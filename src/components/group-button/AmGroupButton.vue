<template>
  <div class="am-group-button">
    <slot />
  </div>
</template>

<style lang="scss">
// Badge base styles
.am-group-button {
  display: flex;
  align-items: center;

  & > button, & > .am-button-action__transition {
    border-radius: 0 !important;
    border-left-width: 0 !important;
    border-right-width: 0 !important;
  }

  & > :first-child {
    border-radius: 8px 0 0 8px !important;
    border-left-width: 1px !important;
  }

  & > :last-child {
    border-radius: 0 8px 8px 0 !important;
    border-right-width: 1px !important;
  }
}
</style>
