<template>
  <div class="am-avatar-group">
    <AmAvatar
      v-for="avatar in computedAvatars"
      :key="avatar.src"
      :src="avatar.src"
      :label="avatar.label"
      :size="size"
      :icon="icon"
      :iconColor="iconColor"
    />
    <AmAvatar v-if="remainingNumber > 0" :size="size">+{{ remainingNumber }}</AmAvatar>
  </div>
</template>

<script setup lang="ts">
const {
  avatars = [],
  size = 'd',
  max = 3,
  icon = 'user',
  iconColor = 'var(--map-base-danube-fill-3)'
} = defineProps<{
  avatars: { src?: string | null; label: string }[]
  size?: 'xxs' | 'xs' | 's' | 'd' | 'm' | 'l' | 'xl'
  max?: number
  icon?: string
  iconColor?: string
}>()

const computedAvatars = avatars.slice(0, max)
const remainingNumber = avatars.length - max
</script>

<style lang="scss">
// Avatar Group
.am-avatar-group {
  display: flex;
  align-items: center;

  // Avatar
  .am-avatar:not(:first-child) {
    margin-left: -6px;
  }

  // Avatar
  .am-avatar {
    box-shadow: 0 0 0 2px var(--theme-ground-level-1-foreground);
    box-sizing: border-box;
  }
}
</style>
