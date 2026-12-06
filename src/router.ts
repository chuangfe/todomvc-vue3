import { createRouter, createWebHashHistory } from 'vue-router'

import TodoView from './pages/Todo/index.vue';
import { TODO_FILTERS } from './stores/todos.js';

const TodoViewPath = `/:filter(${Object.values(TODO_FILTERS).join("|")})?`

const routes = [
  { path: TodoViewPath, component: TodoView },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router;
