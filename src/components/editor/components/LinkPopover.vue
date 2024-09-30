<template>
  <AmPopover
    trigger="click"
    ref="popoverRef"
    :width="200"
    @show="onShow"
    @hide="onHide"
  >
    <div class="am-flex am-gap-8">
      <AmInput placeholder="Enter Link" v-model="href" autofocus />
      <AmButtonAction
        type="border"
        priority="secondary"
        icon-start="arrow-square-right-up"
        icon-start-category="arrows"
        icon-start-type="outline"
        :disabled="!href"
        @click="openLink"
      />
    </div>


    <AmCheckbox class="am-mt-4" v-model="openInNewTab">
      Open in new tab
    </AmCheckbox>

    <div class="am-flex am-gap-16 am-mt-16">
      <AmButtonAction
        type="border"
        size="s"
        :disabled="!editor.isActive('link')"
        @click="unlink"
      >
        Clear
      </AmButtonAction>

      <AmButtonAction
        class="am-flex-1"
        size="s"
        @click.prevent="applyLink"
      >
        Save
      </AmButtonAction>
    </div>


    <template #reference>
      <AmButtonOption
        size="s"
        type="ghost"
        icon-start-category="text-formatting"
        icon-start="link"
        :active="editor.isActive('link')"
      />
    </template>
  </AmPopover>
</template>

<script setup lang="ts">
import { ref, unref } from 'vue'
import { Editor } from '@tiptap/vue-3';
import AmCheckbox from '@/components/checkbox/AmCheckbox.vue'
import AmButtonOption from '@/components/button/AmButtonOption.vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'

const props = defineProps<{
  editor: Editor,
}>()

const popoverRef = ref(null)
const href = ref<string>('');
const openInNewTab = ref<boolean>(false);

const applyLink = () => {
  props.editor.chain().focus().extendMarkRange('link').setLink({
    href: href.value,
    target: openInNewTab.value === true ? '_blank' : '_self',
  }).run();
  unref(popoverRef).hide();
}

const unlink = () => {
  props.editor.chain().focus().extendMarkRange('link').unsetLink().run()
  unref(popoverRef).hide();
}

const openLink = () => {
  window.open(href.value, '_blank')
}

const onShow = () => {
  const currentValue = props.editor.getAttributes('link')
  href.value = currentValue.href
  openInNewTab.value = currentValue.target === '_blank'
}

const onHide = () => {
  href.value = ''
  openInNewTab.value = false
}
</script>
