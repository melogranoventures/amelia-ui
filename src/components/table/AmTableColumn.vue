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
  slot?: string
  sortable?: boolean
  sortOrder?: 'asc' | 'desc' | null
  'show-label'?: boolean
}

export type { TableColumn }
</script>
