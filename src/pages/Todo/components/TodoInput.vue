<script setup lang="ts">
import useTodosStore from '@/stores/todos';
import { ref } from 'vue';

const todosStore = useTodosStore();

const title = ref('');

function onSubmit() {
  if (title.value) {
    todosStore.add(title.value);
    title.value = '';
  }
}
</script>

<template>
  <!-- TODO: v-model 綁定輸入值、@keydown.enter 新增、@blur 清空 -->
  <input
    class="input"
    placeholder="What needs to be done?"
    autofocus
    v-model.trim="title"
    @keyup.enter="onSubmit"
  />
</template>

<style scoped lang="scss">
@use '@/constants/colors' as *;

.input {
  margin: 0;
  padding: 16px 16px 16px 60px;
  width: 100%;
  height: 100%;
  font-size: 24px;
  font-family: inherit;
  font-weight: inherit;
  color: inherit;

  border: none;
  box-shadow: inset 0 -2px 1px rgba(0, 0, 0, 0.03);
  box-sizing: border-box;

  background: rgba(0, 0, 0, 0.003);

  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  &:focus {
    box-shadow: 0 0 2px 2px $focus-box-shadow;
    outline: 0;
  }

  &::placeholder {
    font-style: italic;
    font-weight: 400;
    color: rgba(0, 0, 0, 0.4);
  }
}
</style>
