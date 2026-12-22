import React from 'react';
import './StatCard.css';

function StatCard({ title, value, change, isPositive }) {
  return (
    <div className="stat-card">
      <span className="stat-title">{title}</span>
      <div className="stat-value">{value}</div>
      <span className={`stat-change ${isPositive ? 'positive' : 'negative'}`}>
        {isPositive ? '▲' : '▼'} {change}%
      </span>
    </div>
  );
}

export default StatCard;