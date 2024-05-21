<template>
  <div></div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

interface TableColumn {
  prop?: string
  label?: string
  width?: number
  fixed?: boolean | ('left' | 'right')
  type?: 'default' | 'selection' | 'scroll'
}

defineProps<TableColumn>()

export type { TableColumn }
</script>
