<template>
  <div class="am-upload" :class="{ active: localModelValue }">
    <!-- Uploader -->
    <ElUpload
      ref="elUpload"
      v-model="localModelValue"
      v-bind="{ ...$props, ...$attrs }"
      :on-change="onFileChange"
    >
      <!-- File Not Uploaded -->
      <div v-if="!localModelValue">
        <AmUploadItem :upload-requirements="props.uploadRequirements" :title="props.title" />
      </div>
      <!-- /File Not Uploaded -->

      <!-- File Uploaded -->
      <div v-if="localModelValue" class="am-upload-item__container">
        <!-- File Image -->
        <FileImage />
        <!-- /File Image -->

        <!-- Upload Text -->
        <div class="am-upload-item__container__text">
          <span class="regular-14">
            {{
              typeof localModelValue === 'string'
                ? JSON.parse(localModelValue).fileName
                : localModelValue.name
            }}
          </span>
          <span class="regular-12 text-muted am-direction-ltr">{{
            formatFileSize(
              typeof localModelValue === 'string'
                ? JSON.parse(localModelValue).fileSize
                : localModelValue.size
            )
          }}</span>
        </div>
        <!-- /Upload Text -->

        <!-- Delete File -->
        <AmButtonAction
          priority="danger"
          icon-start="trash-bin"
          size="s"
          @click.stop="deleteFile"
        />
        <!-- /Delete File -->
      </div>
      <!-- /File Uploaded -->
    </ElUpload>
    <!-- /Uploader -->
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { UploadUserFile } from 'element-plus'
import FileImage from '@/assets/images/upload/file.svg?component'
import AmButtonAction from '../button/AmButtonAction.vue'
import AmUploadItem from '@/components/upload/AmUploadItem.vue'

const props = defineProps<{
  modelValue?: UploadUserFile | string | null
  uploadRequirements?: string
  title?: string
}>()

const emit = defineEmits(['update:modelValue'])

const elUpload = ref()

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const onFileChange = (file: UploadUserFile) => {
  localModelValue.value = file
}

const deleteFile = () => {
  localModelValue.value = null
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) {
    return `${bytes} B`
  } else if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`
  } else if (bytes < 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  } else {
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`
  }
}
</script>

<style lang="scss">
// Upload
.am-upload {
  // Element Upload
  .el-upload {
    // Upload Dragger
    .el-upload-dragger {
      border: none;
      padding: 0;
      background: unset;
    }
  }

  // Active
  &.active {
    // Container
    .am-upload-item__container {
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
