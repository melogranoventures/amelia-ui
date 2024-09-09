<template>
  <div :class='`am-avatar-upload size-${props.size}`'>
    <div
      class="am-avatar-upload__inner"
      :style="{ 'background-image': imageSrc ? `url(${ imageSrc })` : undefined }"
      @click="replaceFile"
    >
      <!-- Empty State -->
      <div v-if="!imageSrc" class="am-flex am-flex-direction-column am-align-items-center">
        <AmIcon name="upload-cloud" size="l" color='var(--map-base-danube-fill-3)' class="am-mb-4" />
        <div :class="isLargeSize ? 'medium-14' : 'medium-12'" style="color: var(--map-brand-primary-symbol-1);">Upload Avatar</div>
        <div :class="isLargeSize ? 'regular-12': 'regular-10'">PNG, JPG, JPEG</div>
      </div>
      <!-- /Empty State -->

      <template v-else>
        <div
          class="am-avatar-upload__inner__replace"
        >
          <AmIcon
            name="arrow-tail-refresh"
            category="arrows"
            color="var(--primitive-white)"
            :size="props.size"
            @click="replaceFile"
          />
          <div :class="isLargeSize ? 'medium-14' : 'medium-12'" style="color: var(--primitive-white)">Replace</div>
        </div>

        <AmButtonAction
          class="am-avatar-upload__inner__delete"
          icon-start="trash-bin"
          type="ghost"
          priority="danger"
          :size="isLargeSize ? 'd': 'xxs'"
          @click.stop="deleteFile"
        />
      </template>

    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineEmits } from 'vue'
import AmIcon from '@/components/icon/AmIcon.vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'

const props = withDefaults(defineProps<{
  imageSrc?: string | null,
  size?: 'l' | 'd',
  multiple?: boolean,
}>(), {
  size: 'l',
  multiple: false
})

const emit = defineEmits(['delete', 'replace'])

const isLargeSize = computed(() => {
  return props.size === 'l'
})

const deleteFile = () => {
  emit('delete')
}

const replaceFile = () => {
  emit('replace')
}
</script>

<style lang="scss">
.am-avatar-upload {
  border: 1px dashed var(--map-base-danube-stroke--1);
  border-radius: 50%;
  height: 168px;
  width: 168px;
  flex-shrink: 0;
  padding: 4px;

  &__inner {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--map-base-danube-fill--3);
    background-repeat: no-repeat;
    background-size: cover;
    position: relative;
    cursor: pointer;

    &:hover {
      .am-avatar-upload__inner__replace {
        display: flex;
      }
    }

    &__replace {
      width: 100%;
      height: 100%;
      display: none;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      background: rgba(7, 14, 22, 0.70);
      border-radius: 50%;
      transition: opacity 0.2s;
    }

    &__delete {
      border-radius: 50%;
      background-color: var(--primitive-white);
      position: absolute;
      bottom: 0;
      right: 0;

      .am-button-action__transition {
        border-radius: 50%;
      }
    }
  }

  &.size-d {
    width: 104px;
    height: 104px;
  }
}
</style>
