<script setup lang="ts">
import useTodosStore, { TODO_FILTERS } from '@/stores/todos';
import { computed } from 'vue';

const todosStore = useTodosStore();
</script>

<template>
  <div
    class="todo-footer"
    data-testid="todo-footer"
    v-if="todosStore.computeds.hasTodos"
  >
    <div class="flex">
      <span class="todo-count" data-testid="todo-count">
        <strong>{{ todosStore.computeds.todosUncompletedLength }}</strong> item
        left
      </span>

      <!-- TODO: 有已完成項目時才顯示 (v-if)，@click 清除已完成 -->
      <button
        class="clear-completed"
        data-testid="clear-completed-button"
        @click="todosStore.clearCompleted"
        v-if="todosStore.computeds.hasTodosCompleted"
      >
        Clear completed
      </button>
    </div>

    <ul class="filters">
      <!-- TODO: 改成 v-for 渲染 All / Active / Completed，目前選中的加上 selected class -->
      <li v-for="value in TODO_FILTERS" :key="value">
        <a
          :class="['filter-content', { selected: value === todosStore.filter }]"
          :href="`#/${value}`"
          :data-testid="`filter-${value}`"
          >{{ value.toLocaleUpperCase() }}</a
        >
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
@use '@/constants/colors' as *;

button {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font-size: 100%;
  vertical-align: baseline;
  font-family: inherit;
  font-weight: inherit;
  color: inherit;
  -webkit-appearance: none;
  appearance: none;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.todo-footer {
  padding: 10px 15px;
  text-align: center;
  font-size: 15px;
  border-top: 1px solid #e6e6e6;
  position: relative;

  &:before {
    content: '';
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 50px;
    overflow: hidden;
    box-shadow:
      0 1px 1px rgba(0, 0, 0, 0.2),
      0 8px 0 -3px #f6f6f6,
      0 9px 1px -3px rgba(0, 0, 0, 0.2),
      0 16px 0 -6px #f6f6f6,
      0 17px 2px -6px rgba(0, 0, 0, 0.2);
  }
}

.flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.todo-count {
  text-align: left;
}

.filters {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  align-items: center;
  transform: translateX(-50%);
  position: absolute;
  left: 50%;
  top: 10px;

  .filter-content {
    margin: 3px;
    padding: 3px 7px;
    color: inherit;
    text-decoration: none;
    border: 1px solid transparent;
    border-radius: 3px;

    &.selected,
    &:hover {
      border-color: $focus-filter;
    }
  }
}

.clear-completed {
  line-height: 19px;
  text-decoration: none;
  cursor: pointer;
  position: relative;

  &:hover {
    text-decoration: underline;
  }
}
</style>
