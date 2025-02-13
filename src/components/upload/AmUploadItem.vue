<template>
  <div class="am-upload-item">
    <div class="am-upload-item__container">
      <!-- Upload Image -->
      <UploadImage class="am-upload-item_image" />
      <!-- /Upload Image -->

      <!-- Upload Text & Upload Requirements -->
      <div class="am-upload-item__container__text">
        <!-- Upload Text -->
        <div class="text-secondary regular-14">Drop files here or click to upload</div>
        <!-- Upload Text -->

        <!-- Upload Requirements -->
        <div v-if="props.uploadRequirements" class="regular-12 text-muted">
          {{ props.uploadRequirements }}
        </div>
        <!-- /Upload Requirements -->
      </div>
      <!-- /Upload Text & Upload Requirements -->
    </div>
  </div>
</template>

<script setup lang="ts">
import UploadImage from '@/assets/images/upload/upload.svg?component'

const props = defineProps<{
  uploadRequirements?: string
}>()

</script>

<style lang="scss">
// Upload
.am-upload-item {
  // Container
  &__container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;

    // Text
    &__text {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }

    // Image
    &__image {
      // Path & Rect
      path,
      rect {
        @include transition();
      }

      // Dark
      @include dark {
        path,
        rect {
          fill: var(--map-base-danube-symbol-0);
        }
      }
    }
  }

  // Active
  &.active {
    // Container
    .am-upload__container {
      flex-direction: row;

      // Text
      &__text {
        align-items: flex-start;
      }
    }

    // Button
    button {
      @include flipProperty('margin-left', 'margin-right', auto);
    }
  }
}
</style>
