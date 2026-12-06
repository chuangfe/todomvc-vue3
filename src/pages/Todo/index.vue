<script setup lang="ts">
import useTodosStore from '@/stores/todos.js';
import TodoFooter from './components/TodoFooter.vue';
import TodoHeader from './components/TodoHeader.vue';
import TodoInfo from './components/TodoInfo.vue';
import TodoInput from './components/TodoInput.vue';
import TodoItem from './components/TodoItem.vue';
import TodoToggleAll from './components/TodoToggleAll.vue';

const todosStore = useTodosStore();
</script>

<template>
  <div class="todo-page">
    <TodoHeader />

    <div class="main-content">
      <div class="actions-container">
        <!-- TODO: 有 todo 時才顯示 (v-if) -->
        <div class="toggle-all" v-if="todosStore.computeds.hasTodos">
          <TodoToggleAll />
        </div>

        <TodoInput />
      </div>

      <ul class="todo-list">
        <!-- TODO: 改成 v-for 渲染 todos，並依 filter 篩選 -->
        <li class="todo-li" v-for="todo in todosStore.todos" :key="todo.id">
          <TodoItem v-bind:todo="todo" v-model:title="todo.title" />
        </li>
      </ul>

      <!-- TODO: 有 todo 時才顯示 (v-if) -->
      <TodoFooter />
    </div>

    <TodoInfo />
  </div>
</template>

<style scoped lang="scss">
@use '@/constants/colors' as *;

.todo-page {
  margin: 0 auto;
  padding: 0px 20px;
  width: 100%;
  height: 100%;

  font:
    14px 'Helvetica Neue',
    Helvetica,
    Arial,
    sans-serif;
  font-weight: 300;
  line-height: 1.4;
  color: #111111;

  background: $background-gray;

  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.main-content {
  margin: 0 auto;
  min-width: 0px;
  max-width: 550px;
  background: $background-white;
  box-shadow:
    0 2px 4px 0 rgba(0, 0, 0, 0.2),
    0 25px 50px 0 rgba(0, 0, 0, 0.1);
  position: relative;
}

.actions-container {
  width: 100%;
  height: 65px;
  position: relative;
  z-index: 1;

  .toggle-all {
    position: absolute;
  }
}

.todo-list {
  margin: 0;
  padding: 0;
  list-style: none;

  .todo-li {
    border-bottom: 1px solid #ededed;

    &:last-child {
      border: none;
    }
  }
}
</style>
