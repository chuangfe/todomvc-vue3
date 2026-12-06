<script setup lang="ts">
import useTodosStore from '@/stores/todos';

const todosStore = useTodosStore();
</script>

<template>
  <div class="todo-header">
    <div class="title">todos</div>
  </div>
</template>

<style scoped lang="scss">
@use '@/constants/colors' as *;

.todo-header {
  padding: 10px 0px;
  display: flex;
  justify-content: center;
}

.title {
  font-size: 80px;
  font-weight: 200;
  text-align: center;
  color: $title-color;
  text-rendering: optimizeLegibility;
}
</style>
