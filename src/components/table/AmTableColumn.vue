<template>
  <div></div>
</template>

<script setup lang="ts">
interface TableColumn {
  prop?: string
  label?: string
  width?: number
  fixed?: boolean | ('left' | 'right')
  type?: 'default' | 'selection' | 'scroll'
  slot?: any
  sortable?: boolean
}

export type { TableColumn }
</script>
