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
      <div v-if="!localModelValue" class="am-upload__container">
        <!-- Upload Image -->
        <UploadImage class="am-upload__container__image" />
        <!-- /Upload Image -->

        <!-- Upload Text & Upload Requirements -->
        <div class="am-upload__container__text">
          <!-- Upload Text -->
          <div class="text-secondary regular-14">Drop files here or click to upload</div>
          <!-- Upload Text -->

          <!-- Upload Requirements -->
          <div v-if="uploadRequirements" class="regular-12 text-muted">
            {{ uploadRequirements }}
          </div>
          <!-- /Upload Requirements -->
        </div>
        <!-- /Upload Text & Upload Requirements -->
      </div>
      <!-- /File Not Uploaded -->

      <!-- File Uploaded -->
      <div v-if="localModelValue" class="am-upload__container">
        <!-- File Image -->
        <FileImage />
        <!-- /File Image -->

        <!-- Upload Text -->
        <div class="am-upload__container__text">
          <span class="regular-14">
            {{
              typeof localModelValue === 'string'
                ? JSON.parse(localModelValue).fileName
                : localModelValue.name
            }}
          </span>
          <span class="regular-12 text-muted">{{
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
import { ref, computed, defineEmits } from 'vue'
import type { UploadUserFile } from 'element-plus'
import UploadImage from '@/assets/images/upload/upload.svg?component'
import FileImage from '@/assets/images/upload/file.svg?component'
import AmButtonAction from '../button/AmButtonAction.vue'

const props = defineProps<{
  modelValue?: UploadUserFile | string | null
  uploadRequirements?: string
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
      padding: 16px;
      border-radius: 8px;
      border: 1px solid var(--map-base-danube-stroke--2);
      background: unset;
      @include transition(0.2s);

      // Hover
      &:hover {
        border: 1px solid var(--map-brand-primary-stroke-0);

        // Image
        .am-upload__container__image {
          // Path
          path {
            fill: var(--map-brand-primary-fill-0);
          }

          // Rect
          rect {
            fill: var(--map-brand-primary-fill--3);
          }
        }
      }
    }
  }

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
      justify-content: flex;
      align-items: center;
    }

    // Image
    &__image {
      // Path & Rect
      path,
      rect {
        @include transition();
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
