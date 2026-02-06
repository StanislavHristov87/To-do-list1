import { useState } from "react";

function App() {
  const [text,setText] = useState("");
  const [todos,setTodos] = useState<string[]>([]);

  const addTodo = () => {
    if (text.trim() === "") return;
    setTodos([...todos, text]);
    setText("");
  };

  const removeTodo = (indexToRemove: number) => {
    setTodos(todos.filter((_,index) => index !== indexToRemove));
  };

  return (
    <div>
      <h1>TOdo App</h1>

      <input
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="Type task"
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo,index) => (
          <li key={index}>{todo}
          <button onClick={() => removeTodo(index)}>Remove</button>
          </li>
        ))}
      </ul>
      <p>
      {text}
      </p>
    </div>
  );
}

export default App;