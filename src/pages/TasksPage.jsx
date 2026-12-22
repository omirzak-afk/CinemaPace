import React, { useState } from 'react';
import TaskForm from '../components/lab11/TaskForm';
import TaskList from '../components/lab11/TaskList';
import TaskFilter from '../components/lab11/TaskFilter';

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');

  const handleAddTask = (title) => {
    setTasks((prev) => [...prev, { id: Date.now() + Math.random(), title, completed: false }]);
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'Active') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  return (
    <div className="container" style={{ maxWidth: '650px', margin: '0 auto', padding: '20px', color: '#fff' }}>
      <h1>Task Manager (Lab 11)</h1>
      <TaskForm onAddTask={handleAddTask} />
      <TaskFilter currentFilter={filter} onFilterChange={setFilter} />
      <TaskList tasks={filteredTasks} onToggle={handleToggleTask} onDelete={handleDeleteTask} />
    </div>
  );
}