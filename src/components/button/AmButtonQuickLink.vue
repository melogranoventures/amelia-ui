<template>
  <div ref="badge" class="am-button-quick-link medium-12">
    <div class="am-button-quick-link__content">
      <slot />
    </div>
    <AmIcon
      name="arrow-alt-round-right"
      category="arrows"
      type="line"
      color="var(--map-accent-blossom-symbol-2)"
      size="s"
    />
  </div>
</template>

<style scoped lang="scss">
// Button Quick Link
.am-button-quick-link {
  box-sizing: border-box;
  align-items: center;
  display: inline-flex;
  flex-shrink: 0;
  white-space: nowrap;
  justify-content: center;
  border-radius: 16px;
  background-color: var(--theme-main-danube-o10);
  color: var(--map-accent-blossom-symbol-2);
  padding: 0 10px;
  height: 28px;
  gap: 4px;
  cursor: pointer;

  // Content
  &__content {
    text-overflow: ellipsis;
    overflow: hidden;
    display: flex;
  }

  // Hover
  &:hover {
    color: var(--map-brand-primary-symbol-0);
  }

  // Active
  &:active {
    color: var(--map-brand-primary-symbol-1);
  }

  // Focus
  &:focus {
    box-shadow: 0 0 0 4px var(--theme-main-brand-o40);
  }
}
</style>

<style lang="scss">
// Button Quick Link
.am-button-quick-link {
  // Hover
  &:hover {
    // Icon
    svg * {
      fill: var(--map-brand-primary-symbol-0);
      stroke: var(--map-brand-primary-symbol-0);
    }
  }

  // Active
  &:hover {
    // Icon
    svg * {
      fill: var(--map-brand-primary-symbol-1);
      stroke: var(--map-brand-primary-symbol-1);
    }
  }
}
</style>
