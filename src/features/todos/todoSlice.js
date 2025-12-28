import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [
    { id: 1, text: "Apprendre Redux", status: "todo" }
  ],
};


const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.list.push(action.payload);
    },

    removeTodo: (state, action) => {
      state.list = state.list.filter(todo => todo.id !== action.payload);
    },

    editTodo: (state, action) => {
      const todo = state.list.find(t => t.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text;
      }
    },

    changeStatus: (state, action) => {
      const todo = state.list.find(t => t.id === action.payload.id);
      if (todo) {
        todo.status = action.payload.status;
      }
    },
  },
});
export const { addTodo, removeTodo, editTodo, changeStatus } = todoSlice.actions;
export default todoSlice.reducer;
