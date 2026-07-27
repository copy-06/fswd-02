import React, { useState, useEffect } from "react";
import TodoItem from "./TodoItem";

function TodoList({ user }) {
  const [todoItems, setTodoItems] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    const storedTodos =
      JSON.parse(localStorage.getItem(`todos_${user}`)) || [];
    setTodoItems(storedTodos);
  }, [user]);

  const saveTodoItems = (items) => {
    localStorage.setItem(`todos_${user}`, JSON.stringify(items));
  };

  const handleAddTodo = () => {
    if (newTodo.trim() !== "") {
      const updatedTodos = [
        ...todoItems,
        {
          id: Date.now(),
          text: newTodo,
        },
      ];

      setTodoItems(updatedTodos);
      saveTodoItems(updatedTodos);
      setNewTodo("");
    }
  };

  const handleDeleteTodo = (id) => {
    const updatedTodos = todoItems.filter((item) => item.id !== id);

    setTodoItems(updatedTodos);
    saveTodoItems(updatedTodos);
  };

  return (
    <div className="app">
      <h1>Welcome, {user}!</h1>

      <div className="add-todo">
        <input
          type="text"
          placeholder="Enter a new task"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />

        <button onClick={handleAddTodo}>Add</button>
      </div>

      <ul className="todo-list">
        {todoItems.map((item) => (
          <TodoItem
            key={item.id}
            item={item}
            onDelete={handleDeleteTodo}
          />
        ))}
      </ul>
    </div>
  );
}

export default TodoList;