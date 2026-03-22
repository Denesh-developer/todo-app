import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // 🔥 Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) {
      setTodos(saved);
    }
  }, []);

  // 🔥 Save to localStorage
  useEffect(() => {
    if(todos.length>0){
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos]);

  return (
    <div className="container">
      <h2 className="title">Todo App</h2>

      {/* Input + Add */}
      <div className="input-box">
        <input
          className="input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter task..."
        />

        <button
          className="add-btn"
          onClick={() => {
            if (text === "") return;

            const newTodo = {
              id: Date.now(),
              text: text,
            };

            setTodos([...todos, newTodo]);
            setText("");
          }}
        >
          Add
        </button>
      </div>

      {/* List */}
      <ul className="list">
        {todos.map((todo) => {
          return (
            <li className="list-item" key={todo.id}>
              <span className="todo-text">{todo.text}</span>

              <button
                className="delete-btn"
                onClick={() => {
                  const updated = todos.filter((t) => {
                    return t.id !== todo.id;
                  });
                  setTodos(updated);

                    localStorage.setItem("todos",JSON.stringify(updated));
                }}
              >
                Delete
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;