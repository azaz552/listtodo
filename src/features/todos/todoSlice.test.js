import reducer, {
  addTodo,
  removeTodo,
  editTodo,
  changeStatus,
} from './todoSlice';

test('état initial', () => {
  expect(reducer(undefined, {})).toEqual({ list: [] });
});

test('ajout d’un todo', () => {
  const state = reducer(
    { list: [] },
    addTodo({ id: 1, text: 'Test', status: 'todo' })
  );
  expect(state.list.length).toBe(1);
});

test('suppression d’un todo', () => {
  const state = reducer(
    { list: [{ id: 1, text: 'Test', status: 'todo' }] },
    removeTodo(1)
  );
  expect(state.list.length).toBe(0);
});

test('modification du texte', () => {
  const state = reducer(
    { list: [{ id: 1, text: 'Ancien', status: 'todo' }] },
    editTodo({ id: 1, text: 'Nouveau' })
  );
  expect(state.list[0].text).toBe('Nouveau');
});

test('changement de statut', () => {
  const state = reducer(
    { list: [{ id: 1, text: 'Test', status: 'todo' }] },
    changeStatus({ id: 1, status: 'done' })
  );
  expect(state.list[0].status).toBe('done');
});
