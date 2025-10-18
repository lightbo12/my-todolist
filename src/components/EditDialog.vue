<!-- src/components/EditDialog.vue -->
<script setup>
import { ref, watch } from 'vue'

// 1. 定义props：需要显示状态和要编辑的任务
const props = defineProps(['show','task'])

// 2. 定义事件：告诉父组件"用户操作了对话框"
const emit = defineEmits(['update:show', 'save'])

// 3. 编辑表单数据（在组件内部管理）
const editTitle = ref('')
const editDesc = ref('')
const editTime = ref('')

// 4. 当任务变化时，更新表单数据
watch(() => props.task, (newTask) => {
  if (newTask) {
    editTitle.value = newTask.title
    editDesc.value = newTask.desc
    editTime.value = newTask.time
  }
}, { immediate: true })

// 5. 处理保存
function handleSave() {
  if (!editTitle.value || !editTime.value || !editDesc.value) {
    alert('请完整输入')
    return
  }

  console.log('编辑对话框：用户保存修改', {
    title: editTitle.value,
    desc: editDesc.value,
    time: editTime.value
  })

  // 发出保存事件，携带更新后的数据
  emit('save', {
    title: editTitle.value,
    desc: editDesc.value,
    time: editTime.value
  })

  // 关闭对话框
  emit('update:show', false)
}

// 6. 处理取消
function handleCancel() {
  console.log('编辑对话框：用户取消编辑')
  emit('update:show', false)
}
</script>

<template>

    <div class="edilt" v-if="show">
      <div class="small">
        <h3>修改任务</h3>
       <div class="small-change">
         <span>修改标题：</span>
        <input class="change" type="text" name="" id="" v-model="editTitle">
       </div>
       <div class="small-change">
         <span>修改详情：</span>
        <input class="change" type="text" name="" id="" v-model="editDesc">
       </div>
       <div class="small-change">
         <span>修改时间：</span>
        <input class="change" type="text" name="" id="" v-model="editTime">
       </div>
       <button class="left" @click="handleCancel">取消</button>
       <button class="right" @click="handleSave">保存</button>
      </div>
    </div>
</template>

