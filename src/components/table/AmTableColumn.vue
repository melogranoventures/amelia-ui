<template>
  <div></div>
</template>

<script setup lang="ts">
import { defineProps, inject, onMounted, useSlots } from 'vue'

const slots = useSlots()

interface TableColumn {
  prop?: string
  label?: string
  width?: number
  fixed?: boolean | ('left' | 'right')
  type?: 'default' | 'selection' | 'scroll'
  slot?: any
}

const props = defineProps<TableColumn>()

const registerColumn = inject<(column: TableColumn) => void>('registerColumn')

onMounted(() => {
  if (registerColumn) {
    registerColumn({ ...props, slot: slots.default ? slots.default : null })
  }
})

export type { TableColumn }
</script>
