import "./App.css";
import { useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import TodoStats from "./components/TodoStats";

function App() {
  const [dark, setDark] = useState(false);

  const toggleMode = () => {
    document.body.classList.toggle("dark");
    setDark(!dark);
  };

  return (
    <div className="app-container">
      <h1>Todo App</h1>

      <button className="mode-btn" onClick={toggleMode}>
        {dark ? "Light Mode ☀️" : "Dark Mode 🌙"}
      </button>

      <AddTodo />
      <TodoList />
      <TodoStats />
    </div>
  );
}

export default App;
