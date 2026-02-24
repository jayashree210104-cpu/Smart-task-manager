import React, { useState } from 'react';

function TaskItem({ task, onDelete, onToggleComplete }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      onDelete(task.id);
    }, 300);
  };

  return (
    <li
      className={`task-item ${task.completed ? 'completed' : ''} ${
        isDeleting ? 'deleting' : ''
      }`}
    >
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task.id)}
        aria-label={`Mark "${task.text}" as ${
          task.completed ? 'incomplete' : 'complete'
        }`}
      />
      <div className="task-content">
        <p className="task-text">{task.text}</p>
        <span className="task-meta">📅 {task.createdAt}</span>
      </div>
      <button
        className="delete-button"
        onClick={handleDelete}
        aria-label={`Delete task "${task.text}"`}
        title="Delete this task"
      >
        🗑️ Delete
      </button>
    </li>
  );
}

export default TaskItem;
