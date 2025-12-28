import { useDispatch } from 'react-redux';
import { removeTodo, editTodo, changeStatus } from '../features/todos/todoSlice';
import { useState } from 'react';

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(todo.text);

  return (
    <div className="todo-item">
      {edit ? (
        <input
          value={text}
          onChange={e => setText(e.target.value)}
        />
      ) : (
        <span>{todo.text}</span>
      )}

      <select
        value={todo.status}
        onChange={e =>
          dispatch(changeStatus({ id: todo.id, status: e.target.value }))
        }
      >
        <option value="todo">todo</option>
        <option value="in-progress">in-progress</option>
        <option value="done">done</option>
      </select>

      <button type="button" className="edit" onClick={() => setEdit(!edit)}>Edit</button>

      {edit && (
        <button type="button" className="save" 
          onClick={() => {
            dispatch(editTodo({ id: todo.id, text }));
            setEdit(false);
          }}
        >
          Save
        </button>
      )}

      <button type="button" className="delete" onClick={() => dispatch(removeTodo(todo.id))}>
        Delete
      </button>
    </div>
  );
}
