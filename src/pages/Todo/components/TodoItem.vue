<script setup lang="ts">
import useTodosStore, { type Todo } from '@/stores/todos';
import { ref, computed, nextTick } from 'vue';

const todosStore = useTodosStore();

const props = defineProps<{ todo: Todo }>();

// 上層傳入的標題模型
const titleModel = defineModel('title', { required: true });

// todo 編輯中 input 的值
const titleDraft = ref(props.todo.title);

// todo 是不是在編輯中
const isEditing = computed(() => props.todo.id === todosStore.editingTodoId);

// 編輯中的 input, 用 ref 抓取並主動觸發 focus
const editInput = ref<HTMLInputElement>();

// 更新 todo
async function onEdit() {
  // 重置標題
  titleDraft.value = props.todo.title;
  // 設定編輯中的 todo
  todosStore.setEditingTodoId(props.todo.id);

  // 等 vue 更新 dom
  await nextTick();

  editInput.value?.focus();
}

function onSubmit() {
  // 有標題才更新 todo
  if (titleDraft.value) {
    titleModel.value = titleDraft.value;
  }

  // 取消編輯模式
  todosStore.setEditingTodoId('');
}

function onEsc() {
  // 這個 event 的定義是取消編輯, 所以要重置草稿
  titleDraft.value = props.todo.title;

  // 取消編輯模式
  todosStore.setEditingTodoId('');
}
</script>

<template>
  <!-- TODO: 依狀態切換 class="completed" / "editing" -->
  <div
    :class="['todo-item', { editing: isEditing, completed: todo.completed }]"
  >
    <!-- TODO: 編輯模式 (v-if="editing")：顯示 .edit，否則顯示 .view -->
    <input
      class="edit"
      ref="editInput"
      v-if="isEditing"
      v-model.trim="titleDraft"
      @keyup.enter="onSubmit"
      @keyup.esc="onEsc"
      @blur="onSubmit"
    />

    <!-- TODO: @dblclick 進入編輯模式 -->
    <div class="view" @dblclick="onEdit" v-else>
      <!-- TODO: v-model 綁定 completed -->
      <input class="toggle" type="checkbox" v-model="todo.completed" />

      <div class="label">{{ todo.title }}</div>

      <!-- TODO: @click 刪除 -->
      <button class="destroy" @click="todosStore.remove(todo.id)" />
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/constants/colors' as *;

.todo-item {
  width: 100%;
  height: 60px;
  position: relative;
  font-size: 24px;

  &.editing {
    border-bottom: none;
    padding: 0;
  }

  &.completed {
    .label {
      color: #949494;
      text-decoration: line-through;
    }
  }

  &:hover {
    .destroy {
      display: block;
    }
  }
}

.view {
  width: 100%;
  height: 100%;
}

.toggle {
  margin: auto 0;

  width: 40px;
  /* auto, since non-WebKit browsers doesn't support input styling */
  height: auto;

  text-align: center;

  border: none; /* Mobile Safari */
  opacity: 0;

  position: absolute;
  top: 0;
  bottom: 0;

  -webkit-appearance: none;
  appearance: none;

  &:checked + .label {
    background-image: url('data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%22-10%20-18%20100%20135%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2250%22%20fill%3D%22none%22%20stroke%3D%22%2359A193%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20fill%3D%22%233EA390%22%20d%3D%22M72%2025L42%2071%2027%2056l-4%204%2020%2020%2034-52z%22%2F%3E%3C%2Fsvg%3E');
  }
}

.label {
  overflow-wrap: break-word;
  padding: 0px 15px 0px 60px;
  display: block;
  line-height: 60px;
  transition: color 0.4s;
  font-weight: 400;
  color: #484848;

  background-image: url('data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%22-10%20-18%20100%20135%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2250%22%20fill%3D%22none%22%20stroke%3D%22%23949494%22%20stroke-width%3D%223%22/%3E%3C/svg%3E');
  background-repeat: no-repeat;
  background-position: center left;
}

.destroy {
  margin: auto 0;
  width: 40px;
  height: 40px;
  font-size: 30px;
  color: #949494;
  transition: color 0.2s ease-out;
  border: none;
  background-color: transparent;
  display: none;
  position: absolute;
  right: 10px;
  top: 0;
  bottom: 0;

  &:after {
    content: '×';
    display: block;
  }

  &:hover {
    color: #c18585;
  }

  &:focus {
    color: #c18585;
    box-shadow: 0 0 2px 2px $focus-box-shadow;
    outline: 0;
  }
}

.edit {
  margin: 0px;
  padding: 0px 16px 0px 60px;
  width: 100%;
  height: 100%;
  border: none;

  &:focus {
    box-shadow: 0 0 2px 2px $focus-box-shadow;
    outline: 0;
  }
}
</style>
