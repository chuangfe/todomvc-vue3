import { mount } from '@vue/test-utils';
import { createPinia } from 'pinia';

import App from '../App.vue';
import router from '../router';

async function mountApp(path = '/') {
  await router.push(path);
  await router.isReady();

  return mount(App, {
    global: { plugins: [createPinia(), router] }
  });
}

async function addTodo(
  wrapper: Awaited<ReturnType<typeof mountApp>>,
  title: string
) {
  const input = wrapper.find('input.input');
  await input.setValue(title);
  await input.trigger('keyup.enter');
}

describe('App', () => {
  it('renders the page title', async () => {
    const wrapper = await mountApp();

    expect(wrapper.text()).toContain('todos');
  });

  it('adds a todo and shows the footer', async () => {
    const wrapper = await mountApp();

    expect(wrapper.find('[data-testid="todo-footer"]').exists()).toBe(false);

    await addTodo(wrapper, 'learn vue');

    expect(wrapper.findAll('.todo-item')).toHaveLength(1);
    expect(wrapper.text()).toContain('learn vue');
    expect(wrapper.find('[data-testid="todo-count"]').text()).toContain('1');
  });

  it('toggle all marks every todo as completed and back', async () => {
    const wrapper = await mountApp();
    await addTodo(wrapper, 'a');
    await addTodo(wrapper, 'b');

    const toggleAll = wrapper.find('#toggle-all');
    expect((toggleAll.element as HTMLInputElement).checked).toBe(false);

    await toggleAll.setValue(true);
    expect(wrapper.findAll('.todo-item.completed')).toHaveLength(2);
    expect((toggleAll.element as HTMLInputElement).checked).toBe(true);

    await toggleAll.setValue(false);
    expect(wrapper.findAll('.todo-item.completed')).toHaveLength(0);
  });

  it('filters todos by the url hash', async () => {
    const wrapper = await mountApp();
    await addTodo(wrapper, 'a');
    await addTodo(wrapper, 'b');

    // 完成第一個
    await wrapper.find('.todo-item .toggle').setValue(true);

    await router.push('/active');
    expect(wrapper.findAll('.todo-item')).toHaveLength(1);
    expect(wrapper.find('.todo-item').text()).toContain('b');

    await router.push('/completed');
    expect(wrapper.findAll('.todo-item')).toHaveLength(1);
    expect(wrapper.find('.todo-item').text()).toContain('a');

    await router.push('/');
    expect(wrapper.findAll('.todo-item')).toHaveLength(2);
  });

  it('clear completed removes only completed todos', async () => {
    const wrapper = await mountApp();
    await addTodo(wrapper, 'a');
    await addTodo(wrapper, 'b');

    expect(
      wrapper.find('[data-testid="clear-completed-button"]').exists()
    ).toBe(false);

    await wrapper.find('.todo-item .toggle').setValue(true);
    await wrapper
      .find('[data-testid="clear-completed-button"]')
      .trigger('click');

    expect(wrapper.findAll('.todo-item')).toHaveLength(1);
    expect(wrapper.text()).toContain('b');
  });
});
