import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { getTasks, createTask, updateTask, deleteTask } from './api/tasks';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data } = await getTasks();
      setTasks(data);
    } catch {
      setError('Failed to load tasks. Is the backend running?');
    }
  };

  const handleCreate = async (taskData) => {
    try {
      const { data } = await createTask(taskData);
      setTasks([data, ...tasks]);
      setError('');
    } catch {
      setError('Failed to create task.');
    }
  };

  const handleUpdate = async (taskData) => {
    try {
      const payload = { ...taskData, completed: editingTask.completed };
      const { data } = await updateTask(editingTask.id, payload);
      setTasks(tasks.map((t) => (t.id === data.id ? data : t)));
      setEditingTask(null);
      setError('');
    } catch {
      setError('Failed to update task.');
    }
  };

  const handleToggle = async (task) => {
    try {
      const { data } = await updateTask(task.id, {
        title: task.title,
        description: task.description,
        completed: !task.completed,
      });
      setTasks(tasks.map((t) => (t.id === data.id ? data : t)));
    } catch {
      setError('Failed to toggle task.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await deleteTask(id);
      setTasks(tasks.filter((t) => t.id !== id));
      setError('');
    } catch {
      setError('Failed to delete task.');
    }
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p className="app-stats">
          {completedCount} / {tasks.length} completed
        </p>
      </header>

      <main className="app-main">
        <TaskForm
          onSubmit={editingTask ? handleUpdate : handleCreate}
          editingTask={editingTask}
          onCancel={() => setEditingTask(null)}
        />

        {error && <div className="error-msg">{error}</div>}

        <div className="filter-bar">
          {['all', 'active', 'completed'].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <TaskList
          tasks={filteredTasks}
          onToggle={handleToggle}
          onEdit={setEditingTask}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}
