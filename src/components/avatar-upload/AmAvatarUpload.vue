<template>
  <div :class="['am-avatar-upload', `size-${props.size}`, { 'has-image': imageSrc }]">
    <div
      class="am-avatar-upload__inner"
      :style="{ 'background-image': imageSrc ? `url(${imageSrc})` : undefined }"
      @click="replaceFile"
    >
      <!-- Empty State -->
      <div v-if="!imageSrc" class="am-flex am-flex-direction-column am-align-items-center am-gap-4">
        <AmIcon name="upload-cloud" size="l" color="var(--map-base-danube-fill-3)" />
        <!-- TODO: Redesign - Internationalization -->
        <div class="am-flex am-flex-direction-column am-align-items-center">
          <div
            :class="isLargeSize ? 'medium-14' : 'medium-12'"
            style="color: var(--map-brand-primary-symbol-1)"
          >
            Upload Avatar
          </div>
          <div :class="isLargeSize ? 'regular-12' : 'regular-10'">PNG, JPG, JPEG</div>
        </div>
      </div>
      <!-- /Empty State -->

      <!-- Filled State -->
      <template v-else>
        <div class="am-avatar-upload__inner__replace">
          <!-- TODO: Redesign - Internationalization -->
          <!-- Replace -->
          <AmIcon
            name="arrow-tail-refresh"
            category="arrows"
            color="var(--primitive-white)"
            :size="props.size"
            @click="replaceFile"
          />
          <div
            :class="isLargeSize ? 'medium-14' : 'medium-12'"
            style="color: var(--primitive-white)"
          >
            Replace
          </div>
        </div>
        <!-- /Replace -->

        <!-- Color -->
        <ColorPopover v-if="props.color" :color="props.color" :has-reset="false" @save="saveColor">
          <template #reference>
            <AmButtonAction
              class="am-avatar-upload__inner__color"
              :style="{'background': props.color}"
              icon-only
              :size="isLargeSize ? 'd' : 'xxs'"
              @click.stop="deleteFile"
            />
          </template>
        </ColorPopover>

        <!-- /Color -->

        <!-- Delete -->
        <AmButtonAction
          class="am-avatar-upload__inner__delete"
          icon-start="trash-bin"
          type="ghost"
          priority="danger"
          :size="isLargeSize ? 'd' : 'xxs'"
          @click.stop="deleteFile"
        />
        <!-- /Delete -->
      </template>
      <!-- /Filled State -->
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineEmits } from 'vue'
import AmIcon from '@/components/icon/AmIcon.vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'
import ColorPopover from '@/components/popover/ColorPopover.vue'

const props = withDefaults(
  defineProps<{
    imageSrc?: string | null
    size?: 'l' | 'd'
    multiple?: boolean,
    color?: string
  }>(),
  {
    size: 'l',
    multiple: false,
    color: null
  }
)

const emit = defineEmits(['delete', 'replace', 'saveColor'])

const isLargeSize = computed(() => {
  return props.size === 'l'
})

const deleteFile = () => {
  emit('delete')
}

const replaceFile = () => {
  emit('replace')
}

const saveColor = (color: string) => {
  emit('saveColor', color)
}
</script>

<style lang="scss">
// Avatar Upload
.am-avatar-upload {
  border: 1px dashed var(--map-base-danube-stroke--1);
  border-radius: 50%;
  height: 168px;
  width: 168px;
  flex-shrink: 0;
  padding: 4px;
  @include transition(border-color);

  // Hover
  &:not(.has-image):hover {
    border-color: var(--map-brand-primary-symbol-1);
  }

  // Avatar Upload Inner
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

    // Replace
    &__replace {
      display: flex;
      width: 100%;
      height: 100%;
      gap: 4px;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      background: rgba(7, 14, 22, 0.7);
      border-radius: 50%;
      opacity: 0;
      @include transition(opacity);

      // Hover
      &:hover {
        opacity: 1;
      }
    }

    // Delete
    &__delete {
      border-radius: 50%;
      background: var(--theme-ground-level-1-foreground);
      position: absolute;
      bottom: 0;
      right: 0;

      // Transition
      .am-button-action__transition {
        border-radius: 50%;
      }
    }

    // Color
    &__color {
      border-radius: 50%;
      position: absolute;
      bottom: 0;
      left: 0;
      border: 3px solid var(--theme-wb);

      // Transition
      .am-button-action__transition {
        border-radius: 50%;
      }
    }
  }

  // Size
  &.size-d {
    width: 104px;
    height: 104px;
  }
}
</style>
