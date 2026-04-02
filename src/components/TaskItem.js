import React from 'react';

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
        />
      </div>
      <div className="task-body">
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-desc">{task.description}</p>}
        <span className="task-date">
          {new Date(task.created_at).toLocaleDateString()}
        </span>
      </div>
      <div className="task-actions">
        <button className="btn btn-edit" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn btn-delete" onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </div>
  );
}
