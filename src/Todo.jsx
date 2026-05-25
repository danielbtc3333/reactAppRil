import React, { useState } from 'react';

function Todo() {
  // Initialize with objects to track ID and Text
  const [todos, setTodos] = useState([
    { id: 1, text: 'study' },
    { id: 2, text: 'gym' }
  ]);

  const [input, setInput] = useState('');

  const addTodo = (e) => {
    e.preventDefault(); // Prevent page refresh
    if (!input.trim()) return; // Don't add empty todos

    const newTodo = {
      id: Date.now(), // Generate a unique ID based on time
      text: input
    };

    setTodos([...todos, newTodo]);
    setInput(''); // Clear the input field
  };

  const removeTodo = (id) => {
    // Filter out the todo with the matching ID
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div>
      <form onSubmit={addTodo}>
        <input 
          type="text" 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Enter a new todo..."
        />
        <button type="submit">Add Todo</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => removeTodo(todo.id)}> remove todo </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;