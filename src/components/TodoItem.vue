<script setup>
  const props=defineProps(['item'])
  const emit=defineEmits(['delete','edit'])
  function clear(){
    emit('delete',props.item.id)
  }
  function change(){
  emit('edit',props.item)
  // console.log(11);

  }

</script>
<template>
  <li class="task-card">
    <input type="checkbox" class="task-checkbox" v-model="$props.item.ischeck">
    <button class="clear" @click="clear">删除</button>
    <div class="task-content" @click="change">
      <h3 class="task-title">{{props.item.title}}</h3>
      <p class="task-desc">{{props.item.desc}}</p>
      <time class="task-time">{{props.item.time}}</time>
    </div>
   </li>
</template>
