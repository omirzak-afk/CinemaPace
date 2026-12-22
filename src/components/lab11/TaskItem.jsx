import React from 'react';

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px',
        background: '#1e1e1e',
        border: '1px solid #333',
        borderRadius: '6px',
        marginBottom: '8px',
      }}
    >
      <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span style={{ textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? '#888' : '#fff' }}>
          {task.title}
        </span>
      </label>

      <button
        type="button"
        onClick={() => onDelete(task.id)}
        style={{ padding: '6px 12px', background: '#444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        Удалить
      </button>
    </li>
  );
}