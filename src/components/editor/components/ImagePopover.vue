<template>
  <AmPopover
    trigger="click"
    ref="popoverRef"
    :width="showUrlInput ? 475 : 200"
    :placement="showUrlInput ? 'bottom-end' : 'bottom'"
    :popper-background="props.popperBackground"
    @hide="onHide"
  >
    <template v-if="!showUrlInput">
      <AmButtonAction type="ghost" priority="secondary" @click="showUrlInput = true">
        Insert Image By URL
      </AmButtonAction>

      <el-upload :auto-upload="false" :show-file-list="false" :on-change="uploadImage">
        <template #trigger>
          <AmButtonAction type="ghost" priority="secondary"> Upload Image </AmButtonAction>
        </template>
      </el-upload>
    </template>

    <template v-else>
      <div class="am-flex am-gap-8">
        <AmButtonAction
          type="ghost"
          priority="secondary"
          icon-start-category="arrows"
          icon-start-type="outline"
          icon-start="arrow-tail-left"
          @click="showUrlInput = false"
        />
        <AmInput placeholder="Image Url" v-model="imageUrl" />
        <AmButtonAction @click="applyImageUrl">Save</AmButtonAction>
      </div>
    </template>

    <template #reference>
      <AmButtonOption
        size="s"
        type="ghost"
        icon-start-category="text-formatting"
        icon-start="image"
      />
    </template>
  </AmPopover>
</template>

<script setup lang="ts">
import { ref, unref } from 'vue'
import { Editor } from '@tiptap/vue-3'
import AmButtonOption from '@/components/button/AmButtonOption.vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'
import type { UploadFile } from 'element-plus'
import AmInput from '@/components/input/AmInput.vue'

interface Props {
  editor: Editor
  popperBackground?: 'level-2-foreground' | 'level-1-foreground'
}

const props = withDefaults(defineProps<Props>(), {
  popperBackground: 'level-2-foreground'
})

const popoverRef = ref(null)
const showUrlInput = ref<boolean>(false)
const imageUrl = ref<string | null>(null)

const uploadImage = async (file: UploadFile) => {
  const url = await readFileDataUrl(file.raw)
  props.editor.commands.setImage({ src: url })
  unref(popoverRef).hide()
}

const applyImageUrl = () => {
  props.editor.commands.setImage({ src: imageUrl.value })
  unref(popoverRef).hide()
}

const readFileDataUrl = (file: File): Promise<string> => {
  if (typeof FileReader === 'undefined') {
    return Promise.reject(new Error('FileReader not supported'))
  }

  const reader = new FileReader()

  return new Promise((resolve, reject) => {
    reader.onload = (readerEvent: Event) => {
      const target = readerEvent.target as FileReader
      if (target?.result) {
        resolve(target.result as string)
      } else {
        reject(new Error('Failed to read file'))
      }
    }
    reader.onerror = reject

    reader.readAsDataURL(file)
  })
}

const onHide = () => {
  imageUrl.value = null
}
</script>

<style lang="scss"></style>
