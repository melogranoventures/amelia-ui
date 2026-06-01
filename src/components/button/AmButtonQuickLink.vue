<template>
  <div
    ref="badge"
    class="am-button-quick-link medium-12"
    :class="{ 'am-button-quick-link--foldable': props.foldable }"
  >
    <div
      class="am-button-quick-link__content"
      :class="{ 'am-button-quick-link__content--foldable': props.foldable }"
    >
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

<script setup lang="ts">
interface Props {
  foldable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  foldable: false
})
</script>

<style lang="scss">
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

  // Foldable
  &--foldable {
    flex-shrink: 1;
    white-space: normal;
    height: auto;
  }

  // Content
  &__content {
    text-overflow: ellipsis;
    overflow: hidden;
    display: flex;

    // Foldable
    &--foldable {
      flex-wrap: wrap;
      text-overflow: unset;
      overflow: visible;
      word-break: break-word;
      word-wrap: break-word;
      overflow-wrap: break-word;
      padding: 6px 0;
    }
  }

  // Hover
  &:hover {
    color: var(--map-brand-primary-symbol-0);

    // Icon
    svg * {
      fill: var(--map-brand-primary-symbol-0);
      stroke: var(--map-brand-primary-symbol-0);
    }
  }

  // Active
  &:active {
    color: var(--map-brand-primary-symbol-1);

    // Icon
    svg * {
      fill: var(--map-brand-primary-symbol-1);
      stroke: var(--map-brand-primary-symbol-1);
    }
  }

  // Focus
  &:focus {
    box-shadow: 0 0 0 4px var(--theme-main-brand-o40);
  }
}
</style>
