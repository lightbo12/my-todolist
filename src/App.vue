<script setup>
import { computed, ref } from 'vue';
import { nanoid } from 'nanoid';
import TodoItem from './components/TodoItem.vue';
import TodoForm from './components/TodoForm.vue';
import TodoFilter from './components/TodoFilter.vue';
import EditDialog from './components/EditDialog.vue';
import { useTodoStorage } from './composables/useTodoStorage';
const { dataList}=useTodoStorage()

  function handleFormAdd(newTaskData){
    const newTask = {
    id: nanoid(),
    ...newTaskData,  // 展开表单数据
    ischeck: false
  }
  dataList.value.unshift(newTask)
}
const type=ref('all')
const res=computed(()=>{
  let result
  switch(type.value) {
    case 'completed':
      result= dataList.value.filter(item=>item.ischeck===true)
      break
    case 'pending':
      result =dataList.value.filter(item=>item.ischeck===false)
      break
    default:
      result=dataList.value
  }
  return result
})
function handleFilterChange(filterType) {
  type.value = filterType
}
const state=computed(()=>{
  return {
    total: dataList.value.length,
  completed: dataList.value.filter(item => item.ischeck).length,
  pending: dataList.value.filter(item => !item.ischeck).length
  }
})

// 删除任务
function handleItemDelete(id){
  dataList.value=dataList.value.filter(item=>item.id!==id)
}

// 修改任务

const editingTask = ref(null)        // 当前正在编辑的任务
const showEditDialog = ref(false)    // 对话框显示状态
function handleItemEdit(item){
  editingTask.value = item
  showEditDialog.value = true
  console.log(showEditDialog.value);

}
function handleEditSave(updatedData) {
  console.log('父组件收到保存请求:', updatedData)
  if (editingTask.value) {
    // 更新任务数据
    editingTask.value.title = updatedData.title
    editingTask.value.desc = updatedData.desc
    editingTask.value.time = updatedData.time
  }
}
</script>

<template>
  <!-- 使用main作为主要内容区域 -->
  <main class="app-container">
    <div class="app-body">
      <!-- 使用aside表示侧边栏 -->
      <TodoFilter
      :type="type" :state="state" @change="handleFilterChange"
      ></TodoFilter>
      <!-- 使用section表示主要内容区域 -->
      <section class="main-content">
        <!-- 使用header表示页面头部 -->
        <header class="page-header">
          <h1 class="page-title">TodoList</h1>
        </header>

        <div class="content-card">
          <!-- 使用header表示卡片头部 -->
          <header class="card-header">
            <div class="date-section">
              <time class="current-date">2025年10月15日</time>
              <span class="arrow"></span>
            </div>

            <TodoForm
            @add="handleFormAdd"
            ></TodoForm>
          </header>
          <!-- 使用main表示卡片主要内容 -->
          <main class="tasks-container">
            <!-- 使用ul/li表示列表内容 -->
            <ul class="tasks-list" >
              <TodoItem
              v-for="item in res" :key="item.id" :item="item"
              @delete="handleItemDelete"
              @edit="handleItemEdit"
              ></TodoItem>
              <!-- 更多任务项... -->
            </ul>
              <div v-if="res.length === 0" class="empty">
              {{
                type === 'completed' ? '暂无已完成任务' :
                type === 'pending' ? '暂无未完成任务' :
                '暂无任务，请添加新任务'
              }}
            </div>
          </main>
        </div>
      </section>
    </div>

<EditDialog
:show="showEditDialog"
  :task="editingTask"
  @update:show="showEditDialog = $event"
  @save="handleEditSave"
></EditDialog>
  </main>
</template>

