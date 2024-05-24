<template>
  <AmButtonAction plain @click="dialogVisible = true"> Click to open the Dialog </AmButtonAction>

  <AmDialog v-model="dialogVisible" title="Tips" width="350" :before-close="handleClose" show-close>
    <span>This is a message</span>
    <template #footer>
      <AmButtonAction priority="secondary" @click="dialogVisible = false">Cancel</AmButtonAction>
      <AmButtonAction @click="dialogVisible = false">Confirm</AmButtonAction>
    </template>
  </AmDialog>

  <el-button plain @click="dialogVisible2 = true"> Click to open the Dialog </el-button>

  <el-dialog v-model="dialogVisible2" title="Tips" width="500" :before-close="handleClose">
    <span>This is a message</span>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible2 = false">Cancel</el-button>
        <el-button type="primary" @click="dialogVisible2 = false"> Confirm </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { ElMessageBox } from 'element-plus'
import AmButtonAction from './components/button/AmButtonAction.vue'

const dialogVisible = ref(false)
const dialogVisible2 = ref(false)

const handleClose = (done: () => void) => {
  ElMessageBox.confirm('Are you sure to close this dialog?')
    .then(() => {
      done()
    })
    .catch(() => {
      // catch error
    })
}
</script>
