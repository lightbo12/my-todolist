import { ref, onMounted, watch } from 'vue'

export function useTodoStorage() {
  // 把数据相关的逻辑抽离出来
  const dataList = ref(JSON.parse(localStorage.getItem('list')) || [])

  function saveToLocalStorage() {
    localStorage.setItem('list', JSON.stringify(dataList.value))
  }

  // 监听数据变化自动保存
  onMounted(() => {
    watch(dataList, saveToLocalStorage, { deep: true })
  })

  return {
    dataList,
  }
}
