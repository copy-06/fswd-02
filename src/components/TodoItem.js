import React from "react";

function TodoItem({ item, onDelete }) {
  return (
    <li className="todo-item">
      <span>{item.text}</span>

      <button id="del" onClick={() => onDelete(item.id)}>
        Delete
      </button>
    </li>
  );
}

export default TodoItem;