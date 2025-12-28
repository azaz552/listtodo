import { useDispatch } from "react-redux";
import { addTodo } from "../features/todos/todoSlice";
import { useState } from "react";

export default function AddTodo() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  return (
    <div className="add-todo">
      <input
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button
        onClick={() => {
          dispatch(addTodo({
            id: Date.now(),
            text,
            status: "todo"
          }));
          setText("");
        }}
      >
        Ajouter
      </button>
    </div>
  );
}
