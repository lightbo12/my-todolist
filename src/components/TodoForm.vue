<script setup>
import { ref } from 'vue';
  const title=ref()
  const time=ref()
  const desc=ref()
  const emit=defineEmits(['add'])
  function handleAdd(){
    if(!title.value||!time.value||!desc.value){
      alert('请完整输入')
      return
    }
    emit('add', {
    title: title.value,
    desc: desc.value,
    time: time.value
  })
    title.value = ''
  desc.value = ''
  time.value = ''
  }
</script>

<template>
  <div class="task-input-section">
   <div class="add">
  <span class="first">请输入任务名称：</span><input type="text" v-model="title">
  <span>请输入任务详情：</span><input type="text" v-model="desc">
  <span>请输入时间：</span><input type="text" v-model="time">
</div>
  <button class="add-btn" @click="handleAdd">添加新任务</button>
</div>
</template>
