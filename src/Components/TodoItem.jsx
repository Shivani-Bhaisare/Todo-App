import React from "react";
import { useState } from "react";
import { FaTrash, FaEdit, FaSave } from "react-icons/fa";
import { formatDateTime } from "../utils/date.js";
const TodoItem = ({ todo, onToggle, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(todo.title);

  const save = () => {
    const v = value.trim();
    if (v) onEdit(todo.id, v);
    setIsEditing(false);
  };
  return (
    <div className="card p-4 flex items-start gap-3">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="mt-1 h-5 w-5 accent-primary"
        title="Mark complete"
      />

      <div className="flex-1">
        {isEditing ? (
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && save()}
            className="w-full border border-slate-300 rounded-lg px-3 py-2"
          />
        ) : (
          <p
            className={`font-medium ${
              todo.completed ? "line-through text-slate-400" : "text-slate-800"
            }`}
          >
            {todo.title}
          </p>
        )}
        <p className="text-xs text-slate-500 mt-1">
          {formatDateTime(todo.createdAt)}
        </p>
      </div>

      <div className="flex items-center gap-2">
        {isEditing ? (
          <button className="icon-btn" title="Save" onClick={save}>
            <FaSave />
          </button>
        ) : (
          <button
            className="icon-btn"
            title="Edit"
            onClick={() => setIsEditing(true)}
          >
            <FaEdit />
          </button>
        )}

        <button
          className="icon-btn"
          title="Delete"
          onClick={() => onDelete(todo.id)}
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
