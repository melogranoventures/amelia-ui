<template>
  <div class="am-avatar-group">
    <AmAvatar
      v-for="avatar in computedAvatars"
      :key="avatar.src"
      :src="avatar.src"
      :label="avatar.label"
      :size="props.size"
      :icon="props.icon"
      :iconColor="props.iconColor"
    />
    <AmAvatar v-if="remainingNumber > 0" :size="props.size">
      <span dir="ltr">+{{ remainingNumber }}</span>
    </AmAvatar>
  </div>
</template>

<script setup lang="ts">
interface Props {
  avatars: { src?: string | null; label: string }[]
  size?: 'xxs' | 'xs' | 's' | 'd' | 'm' | 'l' | 'xl'
  max?: number
  icon?: string
  iconColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  avatars: () => [],
  size: 'd',
  max: 3,
  icon: 'user',
  iconColor: 'var(--map-base-danube-fill-3)'
})

const computedAvatars = props.avatars.slice(0, props.max)
const remainingNumber = props.avatars.length - props.max
</script>

<style lang="scss">
// Avatar Group
.am-avatar-group {
  display: flex;
  align-items: center;

  // Avatar
  .am-avatar:not(:first-child) {
    @include flipProperty('margin-left', 'margin-right', -6px);
  }

  // Avatar
  .am-avatar {
    box-shadow: 0 0 0 2px var(--theme-ground-level-1-foreground);
    box-sizing: border-box;
  }
}
</style>
