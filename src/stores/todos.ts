import { defineStore } from 'pinia';
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

// todo 篩選選項
export const TODO_FILTERS = {
  all: 'all',
  active: 'active',
  completed: 'completed'
} as const;

// todo 篩選選項有哪些型別
type TodoFilters = (typeof TODO_FILTERS)[keyof typeof TODO_FILTERS];

const useTodosStore = defineStore('todos', () => {
  const todos = ref<Todo[]>([]);
  const filter = ref<TodoFilters>('all');
  const editingTodoId = ref('');
  const route = useRoute();

  const computeds = computed(() => {
    const todosCompleted = todos.value.filter((item) => item.completed);
    const todosUnCompleted = todos.value.filter((item) => !item.completed);

    return {
      hasTodos: !!todos.value.length,
      hasTodosCompleted: !!todosCompleted.length,
      todosUncompletedLength: todosUnCompleted.length
    };
  });

  // 篩選顯示 todos
  const todoComputed = computed(() => {
    switch (filter.value) {
      case TODO_FILTERS.active: {
        return todos.value.filter((item) => !item.completed);
      }

      case TODO_FILTERS.completed: {
        return todos.value.filter((item) => item.completed);
      }

      default: {
        return todos.value.slice(0);
      }
    }
  });

  const todosToggleAll = computed({
    // 只要有一個沒完成的 todo, 全部完成就不能打勾
    get: () => {
      const findUnCompleted = todos.value.find((item) => !item.completed);
      return !findUnCompleted;
    },
    set: (val: boolean) => {
      todos.value.forEach((todo) => {
        todo.completed = val;
      });
    }
  });

  // 新增 todo
  function add(title: string) {
    todos.value.push({
      id: Date.now().toString(),
      title,
      completed: false
    });
  }

  // 刪除 todo
  function remove(id: string) {
    todos.value = todos.value.filter((todo) => todo.id !== id);
  }

  function setEditingTodoId(id: string) {
    editingTodoId.value = id;
  }

  function clearCompleted() {
    todos.value = todos.value.filter((todo) => !todo.completed);
  }

  // 監視網址, 更新 todos 的篩選
  watch(
    () => route.params.filter,
    (newVal) => {
      switch (newVal) {
        case TODO_FILTERS.active: {
          filter.value = TODO_FILTERS.active;
          break;
        }

        case TODO_FILTERS.completed: {
          filter.value = TODO_FILTERS.completed;
          break;
        }

        default: {
          filter.value = TODO_FILTERS.all;
          break;
        }
      }
    },
    { immediate: true }
  );

  return {
    todos: todoComputed,
    filter,
    editingTodoId,
    computeds,
    todosToggleAll,
    add,
    remove,
    setEditingTodoId,
    clearCompleted
  };
});

export default useTodosStore;
