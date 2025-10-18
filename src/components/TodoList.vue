<script setup>
import TodoItem from './TodoItem.vue'

// 接收任务列表数据
defineProps({
  tasks: {
    type: Array,
    required: true
  }
})

// 定义事件，继续向上传递
const emit = defineEmits(['edit', 'delete', 'toggle'])

function handleEdit(task) {
  emit('edit', task)
}

function handleDelete(taskId) {
  emit('delete', taskId)
}

function handleToggle(taskId) {
  emit('toggle', taskId)
}
</script>

<template>
  <main class="tasks-container">
    <ul class="tasks-list">
      <!-- 遍历任务，为每个任务创建TodoItem组件 -->
      <TodoItem
        v-for="item in tasks"
        :key="item.id"
        :task="item"
        @edit="handleEdit"
        @delete="handleDelete"
        @toggle="handleToggle"
      />
    </ul>

    <!-- 空状态提示 -->
    <div v-if="tasks.length === 0" class="empty">
      <slot name="empty">暂无任务</slot>
    </div>
  </main>
</template>


