import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../features/todos/todoSlice';
import TodoItem from './TodoItem';

test('mode édition', () => {
  const store = configureStore({
    reducer: { todos: todoReducer },
    preloadedState: {
      todos: { list: [{ id: 1, text: 'Test', status: 'todo' }] },
    },
  });

  render(
    <Provider store={store}>
      <TodoItem todo={{ id: 1, text: 'Test', status: 'todo' }} />
    </Provider>
  );

  fireEvent.click(screen.getByText('Edit'));
  expect(screen.getByDisplayValue('Test')).toBeInTheDocument();
});
