<script setup lang="ts"></script>

<template>
  <div class="todo-info">
    <p class="item">Double-click to edit a todo</p>

    <p class="item">
      Template by
      <a class="link" href="http://sindresorhus.com">Sindre Sorhus</a>
    </p>

    <p class="item">
      Part of <a class="link" href="http://todomvc.com">TodoMVC</a>
    </p>
  </div>
</template>

<style scoped lang="scss">
.todo-info {
  margin: 65px auto 0;
  color: #4d4d4d;
  font-size: 11px;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.5);
  text-align: center;
}

.item {
  line-height: 1;

  .link {
    color: black;
    text-decoration: none;
    font-weight: 400;

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>
