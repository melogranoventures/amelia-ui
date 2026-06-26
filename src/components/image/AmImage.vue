<template>
  <ElImage ref="image" class="am-image" v-bind="{ ...$props, ...$attrs }">
    <!-- Placeholder -->
    <template v-if="$slots.placeholder" #placeholder>
      <slot name="placeholder" />
    </template>
    <!-- /Placeholder -->

    <!-- Error -->
    <template v-if="$slots.error" #error>
      <slot name="error" />
    </template>
    <!-- /Error -->

    <!-- Viewer -->
    <template v-if="$slots.viewer" #viewer>
      <slot name="viewer" />
    </template>
    <!-- /Viewer -->

    <!-- Progress -->
    <template v-if="$slots.progress" #progress="progress">
      <slot name="progress" v-bind="progress" />
    </template>
    <!-- /Progress -->

    <!-- Toolbar -->
    <template v-if="$slots.toolbar" #toolbar="toolbar">
      <slot name="toolbar" v-bind="toolbar" />
    </template>
    <!-- /Toolbar -->

    <!-- Viewer Error -->
    <template v-if="$slots['viewer-error']" #viewer-error="viewerError">
      <slot name="viewer-error" v-bind="viewerError" />
    </template>
    <!-- /Viewer Error -->
  </ElImage>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { ImageInstance, ImageProps } from 'element-plus'

defineProps<ImageProps>()

const image = ref<ImageInstance>()

const showPreview = () => {
  image.value?.showPreview()
}

defineExpose({
  showPreview
})
</script>

<style lang="scss">
// Image
.am-image {
  // Inner
  .el-image__inner {
    display: block;
  }
}
</style>
