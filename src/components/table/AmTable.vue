<template>
  <div
    class="am-table"
    :class="{
      'has-horizontal-scroll': hasHorizontalScroll,
      'is-grouped': props.groupBy
    }"
  >
    <div ref="hiddenColumns" style="display: none">
      <slot />
    </div>
    <AmScrollbar ref="scrollBarRef" :always="props.alwaysShowScrollbar" @scroll="syncPosition()">
      <div class="am-table__holder" :class="{ isLoading: props.isLoading }">
        <div class="am-table__header">
          <div class="am-table__header__row" :class="{ 'is-checked': checkedCount > 0 }">
            <div v-if="checkedCount > 0" class="am-table__actions am-flex am-align-items-center">
              <div v-if="props.groupBy">
                <AmButtonAction
                  :class="{ expanded: allGroupsExpanded }"
                  priority="secondary"
                  type="ghost"
                  size="xs"
                  icon-start="arrow-down"
                  icon-start-category="arrows"
                  icon-start-type="outline"
                  @click="toggleExpandAll"
                />
              </div>
              <div class="am-flex am-align-items-center am-gap-16">
                <div
                  class="am-table__header__row__checkbox am-pl-8"
                  :class="{ 'is-with-color-border': props.isWithRowBorder }"
                >
                  <AmCheckbox v-model="checkAll" :indeterminate="isIndeterminate" />
                </div>
                <div class="am-table__actions__content">
                  <span class="medium-12 text-secondary">
                    {{ t('red_count_selected', { count: checkedCount }) }}
                  </span>
                  <AmPopover
                    :visible="deleteConfirmationVisible"
                    placement="bottom"
                    :title="t('red_are_you_sure_delete_items')"
                    :width="176"
                    trigger="click"
                  >
                    <template #reference>
                      <AmButtonAction
                        priority="danger"
                        size="xxs"
                        @click="deleteConfirmationVisible = true"
                      >
                        {{ t('delete') }}
                      </AmButtonAction>
                    </template>
                    <div class="am-table__actions__content__delete">
                      <AmButtonAction
                        class="am-ml-auto"
                        priority="secondary"
                        size="xs"
                        @click="deleteConfirmationVisible = false"
                      >
                        {{ t('close') }}
                      </AmButtonAction>
                      <AmButtonAction
                        priority="danger"
                        size="xs"
                        :loading="props.isBulkDeleteLoading"
                        @click="confirmDelete"
                      >
                        {{ t('delete') }}
                      </AmButtonAction>
                    </div>
                  </AmPopover>
                </div>
              </div>
            </div>
            <template v-else>
              <div
                class="am-table__header__cell regular-12"
                v-for="(column, index) in displayedColumns"
                :key="index"
                :style="getColumnStyle(column, index)"
                :class="{
                  'am-table__header__cell--fixed-left':
                    column.fixed === 'left' || column.fixed === true,
                  'am-table__header__cell--fixed-right': column.fixed === 'right',
                  'is-last-column': isLastLeftFixedColumn(index),
                  'is-first-column': isFirstRightFixedColumn(index),
                  'is-with-color-border': props.isWithRowBorder
                }"
              >
                <div
                  v-if="column.type === 'selection'"
                  class="am-flex am-align-items-center am-gap-8"
                >
                  <div v-if="props.groupBy">
                    <AmButtonAction
                      :class="{ expanded: allGroupsExpanded }"
                      priority="secondary"
                      type="ghost"
                      size="xs"
                      icon-start="arrow-down"
                      icon-start-category="arrows"
                      icon-start-type="outline"
                      @click="toggleExpandAll"
                    />
                  </div>
                  <AmCheckbox v-model="checkAll" :indeterminate="isIndeterminate" @click.stop />
                </div>
                <div
                  v-else-if="column.type === 'scroll' && hasHorizontalScroll"
                  class="am-table__header__cell__scroll"
                >
                  <AmButtonAction
                    icon-start="arrow-left"
                    icon-start-category="arrows"
                    icon-start-size="s"
                    icon-start-type="fill"
                    type="fill"
                    priority="secondary"
                    size="xxs"
                    @click="scrollToPreviousColumn"
                  />
                  <AmButtonAction
                    icon-start="arrow-right"
                    icon-start-category="arrows"
                    icon-start-size="s"
                    icon-start-type="fill"
                    type="fill"
                    priority="secondary"
                    size="xxs"
                    @click="scrollToNextColumn"
                  />
                </div>
                <div class="am-flex am-align-items-center am-gap-8" v-else>
                  <span v-if="column['show-label'] !== false" class="text-secondary">
                    {{ column.label }}
                  </span>
                  <AmIcon
                    v-if="column.sortable"
                    class="am-table__header__sort"
                    :class="getColumnSortClass(column)"
                    size="xs"
                    color="var(--map-base-yankees-text--2)"
                    name="arrow-down-up"
                    type="line"
                    category="arrows"
                    outer-size="20px"
                    @click="handleSort(column)"
                  />
                </div>
              </div>
            </template>
          </div>
        </div>
        <AmSkeleton :loading="props.isLoading">
          <template #template>
            <div
              class="am-table__body"
              :class="[props.gapBetweenRows ? `am-gap-${props.gapBetweenRows}` : '']"
            >
              <AmSkeletonItem
                v-for="n in props.skeletonRows"
                :key="n"
                style="height: 56px"
                class="am-my-4"
              />
            </div>
          </template>
          <template #default>
            <div
              class="am-table__body"
              :class="[
                props.groupBy
                  ? 'am-gap-24'
                  : props.gapBetweenRows
                    ? `am-gap-${props.gapBetweenRows}`
                    : ''
              ]"
            >
              <div
                v-for="(group, groupIndex) in groupedData"
                :key="groupIndex"
                class="am-table__body__group"
              >
                <!-- Grouping logic: Display parent row if groupBy is provided -->
                <template v-if="props.groupBy && group.parent">
                  <div
                    class="am-table__body__row am-table__body__row--parent"
                    :class="{ expanded: isExpanded(group) }"
                  >
                    <div class="am-flex am-align-items-center am-gap-8">
                      <AmButtonAction
                        priority="secondary"
                        type="ghost"
                        size="xs"
                        icon-start="arrow-down"
                        icon-start-category="arrows"
                        icon-start-type="outline"
                        @click="toggleExpand(group)"
                      />
                      <AmCheckbox
                        v-if="hasSelectionColumn"
                        :model-value="groupCheckedState[group.parent]"
                        class="am-mr-16"
                        :indeterminate="isGroupIndeterminate(group)"
                        @click.stop
                        @change="toggleGroupCheck(group)"
                      />
                      <span class="medium-18">{{ group.parent }}</span>
                    </div>
                  </div>
                </template>
                <!-- /Grouping logic: Display parent row if groupBy is provided -->

                <!-- Child rows, shown only if expanded or if grouping is not applied -->
                <template v-if="!props.groupBy || isExpanded(group)">
                  <div class="am-flex am-flex-direction-column am-gap-4">
                    <div
                      v-for="(row, rowIndex) in group.rows"
                      :key="rowIndex"
                      class="am-table__body__row"
                      :class="[
                        getRowClassName(row, rowIndex),
                        {
                          selected: row.checked,
                          'am-table__body__row__hoverable': props.hoverable
                        }
                      ]"
                      @click="handleRowClick(row)"
                    >
                      <div
                        class="am-table__body__cell regular-14"
                        v-for="(column, colIndex) in displayedColumns"
                        :key="colIndex"
                        :style="getColumnStyle(column, colIndex, row)"
                        :class="{
                          'am-table__body__cell--fixed-left':
                            column.fixed === 'left' || column.fixed === true,
                          'am-table__body__cell--fixed-right': column.fixed === 'right',
                          'is-last-column': isLastLeftFixedColumn(colIndex),
                          'is-first-column': isFirstRightFixedColumn(colIndex),
                          'is-with-color-border': props.isWithRowBorder
                        }"
                      >
                        <div class="am-table__body__cell__content">
                          <AmCheckbox
                            v-model="row.checked"
                            v-if="column.type === 'selection'"
                            @click.stop
                            @change="toggleRowCheck(group)"
                          />
                          <AmTableCellRenderer v-else :column="column" :row="row" :index="rowIndex">
                            <template #default="{ row, column }">
                              {{ row[column.prop] }}
                            </template>
                          </AmTableCellRenderer>
                        </div>
                      </div>
                    </div>
                  </div>
                </template>
                <!-- /Child rows, shown only if expanded or if grouping is not applied -->
              </div>
            </div>
          </template>
        </AmSkeleton>
      </div>
    </AmScrollbar>
  </div>
</template>

<script setup lang="ts">
import {
  ref,
  onMounted,
  nextTick,
  computed,
  watch,
  useSlots,
  type VNode,
  type Slot,
  inject
} from 'vue'
import AmTableCellRenderer from './AmTableCellRenderer.vue'
import AmTableColumn from './AmTableColumn.vue'
import AmCheckbox from '../checkbox/AmCheckbox.vue'
import AmButtonAction from '../button/AmButtonAction.vue'
import AmSkeletonItem from '../skeleton/AmSkeletonItem.vue'

type TableCellValue = string | number | boolean | null | undefined | object

interface TableRowData {
  [key: string]: unknown
}

interface TableRow extends TableRowData {
  checked: boolean
}

interface TableGroup {
  isParent: boolean
  parent: string
  rows: TableRow[]
}

interface TableColumn {
  prop: string
  label: string
  width?: number
  sortable?: boolean
  fixed?: boolean | 'left' | 'right'
  type?: 'selection' | 'scroll'
  'show-label'?: boolean
  sortOrder?: 'asc' | 'desc' | null
  'sort-order'?: 'asc' | 'desc' | null
  slot?: Slot | undefined
}

interface Props {
  data: TableRowData[] | unknown | null
  isLoading?: boolean
  skeletonRows?: number
  isBulkDeleteLoading?: boolean
  groupBy?: string
  isWithRowBorder?: boolean
  rowClassName?: string | ((row: TableRowData, rowIndex: number) => string)
  gapBetweenRows?: number
  alwaysShowScrollbar?: boolean
  groupByFormatter?: (value: string) => string
  hoverable?: boolean
}

interface ScrollbarRef {
  getWrapRef: () => HTMLElement
}

const t = inject<(key: string, ...args: unknown[]) => string>('$t', (key: string) => key)

const props = withDefaults(defineProps<Props>(), {
  isLoading: false,
  skeletonRows: 6,
  isBulkDeleteLoading: false,
  isWithRowBorder: false,
  rowClassName: '',
  gapBetweenRows: 0,
  alwaysShowScrollbar: false,
  groupByFormatter: (value: string) => value,
  hoverable: true
})

const slots = useSlots()

const emit = defineEmits(['rowClick', 'deleteCheckedRows', 'sort'])

const columns = ref<TableColumn[]>([])
const hiddenColumns = ref<HTMLElement | null>(null)
const scrollBarRef = ref<ScrollbarRef | null>(null)
const leftColumnOffsets = ref<number[]>([])
const rightColumnOffsets = ref<number[]>([])
const deleteConfirmationVisible = ref<boolean>(false)
const hasHorizontalScroll = ref<boolean>(false)
const expandedGroups = ref(new Set())
const groupCheckedState = ref<Record<string, boolean>>({})
const groupedData = ref<TableGroup[]>([])
const allGroupsExpanded = ref(true)

/**
 * Check if the document is in RTL mode
 */
const isRtl = (): boolean => {
  return globalThis.document?.documentElement.getAttribute('dir') === 'rtl'
}

const checkAll = computed({
  get: () => {
    return groupedData.value.every((group) => group.rows.every((row) => row.checked))
  },
  set: (value: boolean) => {
    groupedData.value.forEach((group) => {
      group.rows.forEach((row) => {
        row.checked = value
      })
      groupCheckedState.value[group.parent] = value
    })

    if (!value && deleteConfirmationVisible.value === true) {
      deleteConfirmationVisible.value = false
    }
  }
})

const isIndeterminate = computed(() => {
  const totalRows = groupedData.value.reduce((acc, group) => acc + group.rows.length, 0)
  const checkedRows = groupedData.value.reduce(
    (acc, group) => acc + group.rows.filter((row) => row.checked).length,
    0
  )
  return checkedRows > 0 && checkedRows < totalRows
})

const checkedCount = computed(() => {
  return groupedData.value.reduce(
    (acc, group) => acc + group.rows.filter((row) => row.checked).length,
    0
  )
})

const totalNonFixedColumnWidth = computed(() => {
  return displayedColumns.value.reduce((total, column) => {
    return total + (Number(column.width) || 0)
  }, 0)
})

const totalColumnWidth = computed(() => {
  return displayedColumns.value.reduce((total, column) => {
    if (column.type === 'selection') return total + (props.groupBy ? 80 : 48)
    if (column.type === 'scroll') return total + 86
    return total + (Number(column.width) || 0)
  }, 0)
})

const tableWidth = computed(() => scrollBarRef?.value?.getWrapRef().clientWidth || 0)

const remainingSpace = computed(() => {
  return Math.max(tableWidth.value - totalColumnWidth.value, 0)
})

const displayedColumns = computed(() => {
  return columns.value.filter((column) => {
    // If column type is 'selection' or 'scroll', it should always be displayed
    if (column.type === 'selection' || column.type === 'scroll') {
      return true
    }
    // If groupBy is undefined or column.prop is not equal to groupBy, display the column
    return props.groupBy === undefined || column.prop !== props.groupBy
  })
})

const hasSelectionColumn = computed(() => {
  return displayedColumns.value.some((column) => column.type === 'selection')
})

const calculatedBeforeHeight = computed(() => {
  const headerHeight = 52
  const rowHeight = 64
  const gapBetweenRows = props.gapBetweenRows || 0
  const gapBetweenGroups = 24
  const groupHeaderHeight = 48
  const gap = 24

  if (!props.groupBy || props.isLoading) {
    const numberOfRows = props.isLoading
      ? props.skeletonRows
      : groupedData.value.reduce((total, group) => total + group.rows.length, 0)
    const height = headerHeight + gap + numberOfRows * rowHeight + numberOfRows * gapBetweenRows - 4
    return `${height}px`
  }

  const totalHeight = groupedData.value.reduce((totalHeight, group, index) => {
    let groupHeight = groupHeaderHeight

    if (expandedGroups.value.has(group.parent)) {
      const numberOfRows = group.rows.length
      groupHeight += numberOfRows * rowHeight + (numberOfRows - 1) * gapBetweenRows
    }

    if (index < groupedData.value.length - 1) {
      groupHeight += gapBetweenGroups
    }

    return totalHeight + groupHeight
  }, headerHeight)

  return `${totalHeight}px`
})

const rowWidth = computed(() => {
  return hasHorizontalScroll.value ? 'fit-content' : 'auto'
})

watch(
  () => props.data,
  () => {
    updateGroupedData()
  },
  { deep: true }
)

watch(
  () => props.isBulkDeleteLoading,
  (newValue) => {
    if (newValue === false) {
      deleteConfirmationVisible.value = false
    }
  }
)

watch(
  () => hasHorizontalScroll.value,
  (newVal) => {
    if (!newVal) {
      setScrollClass('')
    }
  }
)

watch(
  () => (slots.default ? slots.default({}) : []),
  (newSlotContent) => {
    const newColumns: TableColumn[] = []
    const fixedLeftColumns: TableColumn[] = []
    const fixedRightColumns: TableColumn[] = []
    const nonFixedColumns: TableColumn[] = []

    const extractColumns = (vNodes: VNode[], depth = 0) => {
      for (const node of vNodes) {
        // Check if the node is an AmTableColumn
        if (node.type === AmTableColumn && node.props) {
          const columnProps = node.props as TableColumn

          // Extract the slot if it exists
          const slot =
            typeof node.children === 'object' && node.children && 'default' in node.children
              ? node.children.default
              : null

          // Add the slot to the columnProps
          const columnPropsWithSlot = { ...columnProps, slot }

          // Check the fixed property and push into the respective array
          if (columnProps.fixed === 'left' || columnProps.fixed === true) {
            fixedLeftColumns.push(columnPropsWithSlot as TableColumn)
          } else if (columnProps.fixed === 'right') {
            fixedRightColumns.push(columnPropsWithSlot as TableColumn)
          } else {
            nonFixedColumns.push(columnPropsWithSlot as TableColumn)
          }
        } else if (node.children && Array.isArray(node.children)) {
          // Recursively extract columns from children
          extractColumns(node.children as VNode[], depth + 1)
        }
      }
    }

    // Extract columns from new slot content
    extractColumns(newSlotContent)

    // Combine all columns in the order: fixed left, non-fixed, fixed right
    newColumns.push(...fixedLeftColumns, ...nonFixedColumns, ...fixedRightColumns)

    // Add sort prop to all that have sortable "true" - seeded from the column's sort-order prop,
    // so a rebuild keeps the arrow the parent controls instead of clearing it
    newColumns.forEach((column) => {
      if (column.sortable) {
        column.sortOrder = column['sort-order'] ?? column.sortOrder ?? null
      }
    })

    // Update the columns ref
    columns.value = newColumns

    // Update offsets and scroll positions
    nextTick(() => {
      calculateOffsets()
      checkHorizontalScroll()
      syncPosition()
    })
  },
  { deep: true, immediate: true }
)

onMounted(() => {
  updateGroupedData()

  nextTick(() => {
    calculateOffsets()
    checkHorizontalScroll()
    syncPosition()
  })
  window.addEventListener('resize', () => {
    calculateOffsets()
    checkHorizontalScroll()
    syncPosition()
  })
})

const syncPosition = () => {
  const wrapRef = scrollBarRef.value ? scrollBarRef.value?.getWrapRef() : null
  if (!wrapRef) return
  const { scrollLeft, offsetWidth, scrollWidth } = wrapRef
  const maxScrollLeftPosition = scrollWidth - offsetWidth - 1
  const rtl = isRtl()

  // In RTL mode, scrollLeft is negative (Chrome/Safari) or positive but inverted (Firefox)
  // scrollLeft = 0 is the start position (right edge in RTL)
  // scrollLeft = -maxScrollLeftPosition (or +maxScrollLeftPosition in Firefox) is the end
  if (rtl) {
    // Use absolute value to handle both Chrome/Safari (negative) and Firefox (positive)
    const absScrollLeft = Math.abs(scrollLeft)
    if (absScrollLeft >= maxScrollLeftPosition) {
      // Scrolled to the end (left edge in RTL) - show shadow on right-fixed column (visually on left)
      setScrollClass('is-scrolling-right')
    } else if (absScrollLeft <= 1) {
      // At the start (right edge in RTL) - show shadow on left-fixed column (visually on right)
      setScrollClass('is-scrolling-left')
    } else {
      setScrollClass('is-scrolling-middle')
    }
  } else {
    if (scrollLeft >= maxScrollLeftPosition) {
      setScrollClass('is-scrolling-right')
    } else if (scrollLeft === 0) {
      setScrollClass('is-scrolling-left')
    } else {
      setScrollClass('is-scrolling-middle')
    }
  }

  checkHorizontalScroll()
}

const setScrollClass = (className: string) => {
  const wrapRef = scrollBarRef.value?.getWrapRef()
  if (!wrapRef) return

  const classList = Array.from(wrapRef.classList).filter(
    (item: unknown) => typeof item === 'string' && !item.startsWith('is-scrolling-')
  )
  classList.push(className)
  wrapRef.className = classList.join(' ')
}

const checkHorizontalScroll = () => {
  const wrapRef = scrollBarRef.value ? scrollBarRef.value?.getWrapRef() : null
  if (!wrapRef) return
  const { offsetWidth, scrollWidth } = wrapRef
  hasHorizontalScroll.value = scrollWidth > offsetWidth
}

const isLastLeftFixedColumn = (index: number) => {
  const fixedColumns = displayedColumns.value.filter(
    (column) => column.fixed === 'left' || column.fixed === true
  )
  return (
    fixedColumns.length > 0 &&
    fixedColumns[fixedColumns.length - 1] === displayedColumns.value[index]
  )
}

const isFirstRightFixedColumn = (index: number) => {
  const fixedRightColumns = displayedColumns.value.filter((column) => column.fixed === 'right')
  return fixedRightColumns.length > 0 && fixedRightColumns[0] === displayedColumns.value[index]
}

const calculateOffsets = () => {
  const wrapRef = scrollBarRef.value?.getWrapRef()
  const leftOffsets: number[] = []
  const rightOffsets: number[] = []
  let currentLeftOffset = 0
  let currentRightOffset = 0

  displayedColumns.value.forEach((column, index) => {
    if (column.fixed === 'left' || column.fixed === true) {
      // Use the actual width of the column element
      const columnElement = wrapRef?.querySelectorAll('.am-table__header__cell')[
        index
      ] as HTMLElement
      if (columnElement) {
        leftOffsets.push(currentLeftOffset)
        currentLeftOffset += columnElement.offsetWidth
      }
    } else {
      leftOffsets.push(0)
    }
  })

  // Calculate offsets for right fixed columns
  for (let i = displayedColumns.value.length - 1; i >= 0; i--) {
    const column = displayedColumns.value[i]
    if (column.fixed === 'right') {
      const columnElement = wrapRef?.querySelectorAll('.am-table__header__cell')[i] as HTMLElement
      if (columnElement) {
        rightOffsets[i] = currentRightOffset
        currentRightOffset += columnElement.offsetWidth
      }
    } else {
      rightOffsets[i] = 0
    }
  }

  leftColumnOffsets.value = leftOffsets
  rightColumnOffsets.value = rightOffsets
}

// Determine flex-grow based on proportion of remaining space
const getFlexGrow = (columnWidth: number) => {
  if (totalNonFixedColumnWidth.value === 0) return 0
  return columnWidth / totalNonFixedColumnWidth.value
}

// Adjust column style
const getColumnStyle = (column: TableColumn, index: number, row?: TableRow) => {
  // Define specific widths for selection and scroll columns
  const fixedWidths = {
    selection: props.groupBy ? '80px' : '48px',
    scroll: '86px'
  }

  let baseStyle: Record<string, string | number>

  // Apply specific widths for selection and scroll columns
  if (column.type === 'selection') {
    baseStyle = {
      flexGrow: 0,
      width: fixedWidths.selection
    }
  } else if (column.type === 'scroll') {
    baseStyle = {
      flexGrow: 0,
      width: fixedWidths.scroll
    }
  } else {
    // Default for other columns with dynamic resizing
    const columnWidth = column.width || 0
    const flexGrow = remainingSpace.value > 0 ? getFlexGrow(columnWidth) : 0

    baseStyle = {
      flexBasis: `${columnWidth}px`,
      flexGrow: flexGrow,
      minWidth: `${columnWidth}px`
    }
  }

  // Adjust styles if the column is fixed
  if (column.fixed === 'left' || column.fixed === true) {
    baseStyle = {
      ...baseStyle,
      left: `${leftColumnOffsets.value[index]}px`,
      position: 'sticky',
      zIndex: 1
    }
  } else if (column.fixed === 'right') {
    baseStyle = {
      ...baseStyle,
      right: `${rightColumnOffsets.value[index]}px`,
      position: 'sticky',
      zIndex: 1
    }
  }

  // Add row border color if applicable
  if (props.isWithRowBorder && row?.color) {
    baseStyle['--row-border-color'] = row.color as string
  }

  return baseStyle
}

const getTotalFixedLeftWidth = () => {
  const wrapRef = scrollBarRef.value?.getWrapRef()

  return displayedColumns.value.reduce((totalWidth, column, index) => {
    if (column.fixed === 'left' || column.fixed === true) {
      const columnElement = wrapRef?.querySelectorAll('.am-table__header__cell')[
        index
      ] as HTMLElement
      return totalWidth + (columnElement ? columnElement.offsetWidth : 0)
    }
    return totalWidth
  }, 0)
}

const getTotalFixedRightWidth = () => {
  return displayedColumns.value.reduce((totalWidth, column, index) => {
    if (column.fixed === 'right') {
      const columnElement = document.querySelectorAll('.am-table__header__cell')[
        index
      ] as HTMLElement
      return totalWidth + (columnElement ? columnElement.offsetWidth : 0)
    }
    return totalWidth
  }, 0)
}

const scrollToNextColumn = () => {
  const wrapRef = scrollBarRef.value?.getWrapRef()
  if (!wrapRef) return

  const rtl = isRtl()

  if (rtl) {
    // In RTL, "next" means scrolling to the left (toward the start of RTL content)
    scrollToPreviousColumnInternal(wrapRef)
  } else {
    scrollToNextColumnInternal(wrapRef)
  }
}

const scrollToNextColumnInternal = (wrapRef: HTMLElement) => {
  const fixedRightWidth = getTotalFixedRightWidth()
  const { scrollLeft, offsetWidth } = wrapRef
  const nextColumnIndex = displayedColumns.value.findIndex((_column, index) => {
    const columnElement = wrapRef?.querySelectorAll('.am-table__header__cell')[index] as HTMLElement
    return (
      columnElement.offsetLeft + columnElement.offsetWidth >
      scrollLeft + offsetWidth - fixedRightWidth
    )
  })

  if (nextColumnIndex !== -1) {
    const nextColumnElement = wrapRef?.querySelectorAll('.am-table__header__cell')[
      nextColumnIndex
    ] as HTMLElement
    const fixedLeftWidth = getTotalFixedLeftWidth()
    wrapRef.scrollTo({
      left: nextColumnElement.offsetLeft - fixedLeftWidth,
      behavior: 'smooth'
    })
  }
}

const scrollToPreviousColumn = () => {
  const wrapRef = scrollBarRef.value?.getWrapRef()
  if (!wrapRef) return

  const rtl = isRtl()

  if (rtl) {
    // In RTL, "previous" means scrolling to the right (toward the end of RTL content)
    scrollToNextColumnInternal(wrapRef)
  } else {
    scrollToPreviousColumnInternal(wrapRef)
  }
}

const scrollToPreviousColumnInternal = (wrapRef: HTMLElement) => {
  const fixedLeftWidth = getTotalFixedLeftWidth()
  const { scrollLeft, offsetWidth } = wrapRef
  const fixedRightWidth = getTotalFixedRightWidth()
  const previousColumnIndex = [...displayedColumns.value].reverse().findIndex((_column, index) => {
    const columnElement = wrapRef?.querySelectorAll('.am-table__header__cell')[
      displayedColumns.value.length - 1 - index
    ] as HTMLElement
    return columnElement.offsetLeft < scrollLeft + fixedLeftWidth
  })

  if (previousColumnIndex !== -1) {
    const previousColumnElement = wrapRef?.querySelectorAll('.am-table__header__cell')[
      displayedColumns.value.length - 1 - previousColumnIndex
    ] as HTMLElement
    wrapRef.scrollTo({
      left:
        previousColumnElement.offsetLeft +
        previousColumnElement.offsetWidth -
        offsetWidth +
        fixedRightWidth,
      behavior: 'smooth'
    })
  }
}

const handleRowClick = (row: TableRow) => {
  emit('rowClick', row)
}

const confirmDelete = () => {
  const checkedRows = groupedData.value
    .reduce((acc, group) => [...acc, ...group.rows], [])
    .filter((row) => row.checked)

  emit('deleteCheckedRows', checkedRows)
}

const isExpanded = (group: TableGroup) => {
  return expandedGroups.value.has(group.parent)
}

const toggleExpand = (group: TableGroup) => {
  if (expandedGroups.value.has(group.parent)) {
    expandedGroups.value.delete(group.parent)
  } else {
    expandedGroups.value.add(group.parent)
  }

  allGroupsExpanded.value = expandedGroups.value.size === groupedData.value.length
}

const toggleExpandAll = () => {
  if (allGroupsExpanded.value) {
    expandedGroups.value.clear()
  } else {
    groupedData.value.forEach((group) => {
      expandedGroups.value.add(group.parent)
    })
  }
  allGroupsExpanded.value = !allGroupsExpanded.value
}

const handleSort = (column: TableColumn) => {
  columns.value.forEach((col) => {
    if (col !== column) {
      col.sortOrder = null
    }
  })

  if (column.sortOrder === null) {
    column.sortOrder = 'asc'
  } else if (column.sortOrder === 'asc') {
    column.sortOrder = 'desc'
  } else {
    column.sortOrder = null
  }

  emit('sort', column.prop, column.sortOrder)
}

const getColumnSortClass = (column: TableColumn) => {
  if (column.sortOrder === 'asc') return 'am-table__header__sort--asc'
  if (column.sortOrder === 'desc') return 'am-table__header__sort--desc'
  return ''
}

const isGroupIndeterminate = (group: TableGroup) => {
  const groupRows = group.rows
  const checkedCount = groupRows.filter((row) => row.checked).length
  return checkedCount > 0 && checkedCount < groupRows.length
}

const toggleRowCheck = (group: TableGroup) => {
  // Check if all rows in the group are checked
  const allChecked = group.rows.every((row) => row.checked)

  // Update the groupCheckedState for the group
  groupCheckedState.value[group.parent] = allChecked
}

const toggleGroupCheck = (group: TableGroup) => {
  const allChecked = group.rows.every((row) => row.checked)
  group.rows.forEach((row) => {
    row.checked = !allChecked
  })

  groupCheckedState.value[group.parent] = !allChecked
}

const getNestedProperty = (obj: TableRowData, path: string): string => {
  return path
    .split('.')
    .reduce(
      (acc: TableRowData | TableCellValue, part) =>
        acc && typeof acc === 'object' ? acc[part] : null,
      obj
    ) as string
}

const updateGroupedData = () => {
  groupCheckedState.value = {}

  if (!props.groupBy) {
    groupedData.value =
      (props.data as TableRowData[])?.map((row) => ({
        isParent: false,
        parent: undefined,
        rows: [
          {
            ...row,
            checked: row.checked === true
          }
        ]
      })) || []
  } else {
    const groups: Record<string, TableGroup> = {}

    ;(props.data as TableRowData[])?.forEach((row) => {
      const groupKey = props.groupByFormatter(getNestedProperty(row, props.groupBy))

      if (!groups[groupKey]) {
        groups[groupKey] = {
          isParent: true,
          parent: groupKey,
          rows: []
        }
        expandedGroups.value.add(groupKey)
      }

      groups[groupKey].rows.push({
        ...row,
        checked: row.checked === true
      })
    })

    groupedData.value = Object.values(groups)
  }
}

const getRowClassName = (row: TableRowData, rowIndex: number): string => {
  if (typeof props.rowClassName === 'function') {
    return props.rowClassName(row, rowIndex)
  }

  return props.rowClassName as string
}

defineExpose({
  calculateOffsets,
  checkHorizontalScroll,
  syncPosition
})
</script>

<style lang="scss">
// Table
.am-table {
  width: 100%;
  display: flex;
  overflow-x: hidden;

  // Scrollbar
  .el-scrollbar {
    width: 100%;
  }

  // Holder
  &__holder {
    display: flex;
    flex-direction: column;
    gap: 24px;
    flex: 1;
    padding-bottom: 12px;

    // Loading
    &.isLoading {
      width: max-content;
      min-width: 100%;
    }
  }

  // Header & Body
  &__header,
  &__body {
    display: flex;
    flex-direction: column;

    // Row
    &__row {
      display: flex;
      flex-direction: row;
      -webkit-tap-highlight-color: transparent;
      width: v-bind(rowWidth);
    }

    // Cell
    &__cell {
      flex: auto;
      flex-shrink: 0;

      // Fixed Left & Fixed Right
      &--fixed-left,
      &--fixed-right {
        position: sticky;
        background-color: var(--theme-ground-level-1-foreground);
        z-index: 3;
        overflow: hidden;
      }

      // Fixed Left
      &--fixed-left {
        @include flipProperty('left', 'right', 0);
      }

      // Fixed Right
      &--fixed-right {
        @include flipProperty('right', 'left', 0);
      }
    }
  }

  // Actions
  &__actions {
    padding: 0 12px 0 8px;
    position: sticky;
    z-index: 1;
    @include flipProperty('left', 'right', 0);

    // RTL
    @include rtl {
      padding: 0 8px 0 12px;
    }

    // Content
    &__content {
      display: flex;
      align-items: center;
      gap: 8px;

      // Text
      span {
        line-height: normal;
      }

      // Delete
      &__delete {
        padding-top: 12px;
        display: flex;
        gap: 8px;
      }
    }
  }

  // Header
  &__header {
    height: 44px;

    // Row
    &__row {
      flex: 1;
      align-items: center;

      // Checked
      &.is-checked {
        position: absolute;
        height: 44px;
        max-width: 100%;
        width: 100%;
        box-sizing: border-box;
        border-bottom: 1px solid var(--theme-divider);
      }

      // Checkbox
      &__checkbox {
        // With Row Border
        &.is-with-color-border {
          @include flipProperty('padding-left', 'padding-right', 8px);
        }
      }

      // Icon
      .am-icon {
        // Icon
        svg {
          @include transition();
        }
      }

      // Expanded
      .expanded {
        // Icon
        .am-icon {
          // Icon
          svg {
            transform: rotate(-180deg);
          }
        }
      }
    }

    // Cell
    &__cell {
      display: flex;
      padding: 4px 12px;
      height: 100%;
      align-items: center;
      box-sizing: border-box;
      color: var(--map-base-yankees-text--1);
      text-transform: uppercase;
      overflow: hidden;
      border-bottom: 1px solid var(--theme-divider);

      // First Of Type
      &:first-of-type {
        @include flipProperty('padding-left', 'padding-right', 16px);

        // With Row Border
        &.is-with-color-border {
          @include flipProperty('padding-left', 'padding-right', 16px);
        }
      }

      // Scroll
      &__scroll {
        display: flex;
        align-items: center;
        gap: 6px;
      }
    }

    // Sort
    &__sort {
      border-radius: 4px;

      // Hover
      &:hover {
        cursor: pointer;
        background: var(--theme-hover);
      }

      // Ascending
      &--asc path:nth-child(1) {
        fill: var(--map-brand-primary-symbol-0) !important;
      }

      // Descending
      &--desc path:nth-child(2) {
        fill: var(--map-brand-primary-symbol-0) !important;
      }
    }
  }

  // Body
  &__body {
    // Row
    &__row {
      align-items: center;
      box-sizing: border-box;
      height: 64px;
      border-bottom: 1px solid var(--theme-divider);

      // Only apply hover styles and pointer cursor when hoverable
      &__hoverable {
        cursor: pointer;

        // Hover
        &:hover {
          // Cell
          .am-table__body__cell {
            background-color: var(--theme-ground-level-2-background);
          }
        }
      }

      // Selected
      &.selected {
        // Cell
        .am-table__body__cell {
          // Opacity Brand Color 0.05 but because of opacity can't use it so we use the hex code
          background-color: #f6f5fd;

          // Dark
          @include dark {
            // Opacity Brand Color 0.05 but because of opacity can't use it so we use the hex code
            background-color: #23253d;
          }
        }
      }

      // Parent
      &--parent {
        height: 48px;
        padding: 8px;
        position: static;

        // Child
        > div {
          position: absolute;
        }

        // Icon
        .am-icon {
          // Icon
          svg {
            @include transition();
          }
        }

        // Expanded
        &.expanded {
          // Icon
          .am-icon {
            // Icon
            svg {
              transform: rotate(-180deg);
            }
          }
        }
      }
    }

    // Cell
    &__cell {
      display: flex;
      height: 100%;
      align-items: center;
      box-sizing: border-box;
      overflow: hidden;

      // First Of Type
      &:first-of-type {
        // With Row Border
        &.is-with-color-border {
          box-shadow: inset 5px 0 0 -1px var(--row-border-color, var(--map-brand-primary-stroke--2));

          // RTL
          @include rtl {
            box-shadow: inset 5px -1px 0 0
              var(--row-border-color, var(--map-brand-primary-stroke--2));
          }
        }

        // Cell Content
        .am-table__body__cell__content {
          @include flipProperty('border-left', 'border-right', 1px solid transparent);
          @include flipProperty('padding-left', 'padding-right', 15px);
          @include flipProperty('padding-right', 'padding-left', 16px);
        }
      }

      // Last Of Type
      &:last-of-type {
        // Cell Content
        .am-table__body__cell__content {
          @include flipProperty('border-right', 'border-left', 1px solid transparent);
          @include flipProperty('padding-right', 'padding-left', 27px);
        }
      }

      // Content
      &__content {
        display: grid;
        align-items: center;
        box-sizing: border-box;
        width: 100%;
        padding: 4px 12px;
        height: 64px;
        border-top: 1px solid transparent;
        border-bottom: 1px solid transparent;

        //  Data
        * {
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
        }

        // Checkbox & Overflow
        .am-checkbox,
        .am-checkbox *,
        .am-overflow-visible,
        .am-overflow-visible * {
          overflow: visible;
        }
      }
    }
  }

  // Has Horizontal Scroll
  &.has-horizontal-scroll {
    // Scrolling Middle, Scrolling Right
    .is-scrolling-middle,
    .is-scrolling-right {
      // Header & Body Cell
      .am-table__header__cell {
        // Last Column
        &.is-last-column {
          overflow: unset;

          // Before
          &::before {
            content: '';
            bottom: 0;
            content: '';
            overflow-x: hidden;
            overflow-y: hidden;
            pointer-events: none;
            position: absolute;
            top: 0;
            touch-action: none;
            width: 10px;
            box-shadow: inset 10px 0 10px -10px rgba(0, 0, 0, 0.15);
            height: v-bind(calculatedBeforeHeight);
            @include flipProperty('right', 'left', -10px);

            // Dark
            @include dark {
              box-shadow: inset 10px 0 10px -10px rgba(0, 0, 0, 0.4);
            }

            // RTL - Mirror shadow direction
            @include rtl {
              box-shadow: inset -10px 0 10px -10px rgba(0, 0, 0, 0.15);

              @include dark {
                box-shadow: inset -10px 0 10px -10px rgba(0, 0, 0, 0.4);
              }
            }
          }
        }
      }
    }

    // Scrolling Middle, Scrolling Left
    .is-scrolling-middle,
    .is-scrolling-left {
      // Header Cell
      .am-table__header__cell {
        // First Column
        &.is-first-column {
          overflow: unset;

          // Before
          &::before {
            content: '';
            bottom: 0;
            content: '';
            overflow-x: hidden;
            overflow-y: hidden;
            pointer-events: none;
            position: absolute;
            top: 0;
            touch-action: none;
            width: 10px;
            box-shadow: inset -10px 0 10px -10px rgba(0, 0, 0, 0.15);
            height: v-bind(calculatedBeforeHeight);
            @include flipProperty('left', 'right', -10px);

            // Dark
            @include dark {
              box-shadow: inset -10px 0 10px -10px rgba(0, 0, 0, 0.4);
            }

            // RTL - Mirror shadow direction
            @include rtl {
              box-shadow: inset 10px 0 10px -10px rgba(0, 0, 0, 0.15);

              @include dark {
                box-shadow: inset 10px 0 10px -10px rgba(0, 0, 0, 0.4);
              }
            }
          }
        }
      }
    }
  }

  // Is Grouped
  &.is-grouped {
    // Header First Cell
    .am-table__header__cell:first-of-type {
      @include flipProperty('padding-left', 'padding-right', 8px);
    }

    // Body First Cell Content
    .am-table__body__cell:first-of-type .am-table__body__cell__content {
      @include flipProperty('padding-left', 'padding-right', 47px);
    }
  }
}
</style>
