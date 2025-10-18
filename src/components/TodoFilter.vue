<script setup>
  const props=defineProps(['type','state'])
  const emit=defineEmits(['change'])
  function handleFilterChange(type){
    emit('change',type)
  }
</script>

<template>
  <aside class="sidebar">
    <button class="filter-btn all " :class="{active:props.type==='all'}" @click="handleFilterChange('all')">查看全部--({{ props.state.total}})</button>
    <button class="filter-btn filter-btn--completed " :class="{active:props.type==='completed'}" @click="handleFilterChange('completed')">已完成--({{ props.state.completed }})</button>
    <button class="filter-btn filter-btn--pending" :class="{active:props.type==='pending'}"  @click="handleFilterChange('pending')">未完成--({{ props.state.pending }})</button>
  </aside>
</template>
