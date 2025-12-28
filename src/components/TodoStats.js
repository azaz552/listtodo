import { useSelector } from 'react-redux';

export default function TodoStats() {
  const todos = useSelector(state => state.todos.list);

  const total = todos.length;
  const todo = todos.filter(t => t.status === 'todo').length;
  const inProgress = todos.filter(t => t.status === 'in-progress').length;
  const done = todos.filter(t => t.status === 'done').length;

  return (
    <div className="todo-stats">
      <p>Total: {total}</p>
      <p>Todo: {todo}</p>
      <p>In progress: {inProgress}</p>
      <p>Done: {done}</p>
    </div>
  );
}
