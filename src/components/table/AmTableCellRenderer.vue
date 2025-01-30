<script lang="ts">
import { h, defineComponent } from 'vue'

export default defineComponent({
  name: 'AmTableCellRenderer',
  props: {
    column: {
      type: Object,
      required: true
    },
    row: {
      type: Object,
      required: true
    },
    index: {
      type: Number,
      required: true
    }
  },
  setup(props) {
    return () => {
      if (props.column.slot) {
        return props.column.slot({ row: props.row, $index: props.index })
      } else {
        return h('div', props.row[props.column.prop])
      }
    }
  }
})
</script>
