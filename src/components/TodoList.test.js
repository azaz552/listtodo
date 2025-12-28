import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../features/todos/todoSlice';
import TodoList from './TodoList';

test('affiche la liste', () => {
  const store = configureStore({
    reducer: { todos: todoReducer },
    preloadedState: {
      todos: {
        list: [{ id: 1, text: 'Todo 1', status: 'todo' }],
      },
    },
  });

  render(
    <Provider store={store}>
      <TodoList />
    </Provider>
  );

  expect(screen.getByText('Todo 1')).toBeInTheDocument();
});
