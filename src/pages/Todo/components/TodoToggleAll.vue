<script setup lang="ts">
import useTodosStore from '@/stores/todos';

const todosStore = useTodosStore();
</script>

<template>
  <!-- TODO: v-model 綁定「全部完成」狀態 -->
  <input
    id="toggle-all"
    class="toggle-input"
    type="checkbox"
    v-model="todosStore.todosToggleAll"
  />

  <label class="toggle-label" for="toggle-all">Mark all as complete</label>
</template>

<style scoped lang="scss">
@use '@/constants/colors' as *;

.toggle-input {
  width: 1px;
  height: 1px;
  opacity: 0;
  position: absolute;

  &:checked + .toggle-label:before {
    color: #484848;
  }

  &:focus + .toggle-label {
    box-shadow: 0 0 2px 2px $focus-box-shadow;
    outline: 0;
  }
}

.toggle-label {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 65px;
  font-size: 0;
  position: absolute;

  &:before {
    content: '❯';
    display: inline-block;
    font-size: 22px;
    color: #949494;
    padding: 10px 27px 10px 27px;
    transform: rotate(90deg);
  }
}
</style>
