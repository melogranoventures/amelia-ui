<template>
  <div class="am-group-button" :class="{ 'am-group-button--divided': props.divided }">
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  divided?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  divided: false
})
</script>

<style lang="scss">
// Group Button
.am-group-button {
  display: flex;
  align-items: center;

  // Buttons
  .am-button-action,
  .am-button-option {
    border-radius: 0 !important;
    border-left-width: 0 !important;
    border-right-width: 0 !important;
  }

  // Divided
  &.am-group-button--divided {
    // Button
    button:not(:last-child) {
      @include flipProperty('border-right-style', 'border-left-style', solid !important);
      @include flipProperty('border-right-width', 'border-left-width', 1px !important);

      // Primary Fill
      &.am-button-action__priority__primary.am-button-action__type__fill {
        @include flipProperty(
          'border-right-color',
          'border-left-color',
          var(--map-brand-primary-symbol--1) !important
        );
      }

      // Secondary Fill
      &.am-button-action__priority__secondary.am-button-action__type__fill {
        @include flipProperty(
          'border-right-color',
          'border-left-color',
          var(--map-base-danube-fill--2) !important
        );
      }

      // Secondary Border
      &.am-button-action__priority__secondary.am-button-action__type__border {
        @include flipProperty(
          'border-right-color',
          'border-left-color',
          var(--map-base-danube-stroke-1) !important
        );
      }
    }
  }

  // First button
  & :first-child button,
  & > button:first-child {
    border-radius: 8px 0 0 8px !important;
    @include flipProperty('border-left-width', 'border-right-width', 1px !important);

    // RTL
    @include rtl {
      border-radius: 0 8px 8px 0 !important;
    }

    // Transition
    .am-button-option__transition,
    .am-button-action__transition {
      border-radius: 8px 0 0 8px !important;

      // RTL
      @include rtl {
        border-radius: 0 8px 8px 0 !important;
      }
    }
  }

  // Last Child
  & :last-child button,
  & > button:last-child {
    border-radius: 0 8px 8px 0 !important;
    @include flipProperty('border-right-width', 'border-left-width', 1px !important);

    // RTL
    @include rtl {
      border-radius: 8px 0 0 8px !important;
    }

    // Transition
    .am-button-option__transition,
    .am-button-action__transition {
      border-radius: 0 8px 8px 0 !important;

      // RTL
      @include rtl {
        border-radius: 8px 0 0 8px !important;
      }
    }
  }
}
</style>
