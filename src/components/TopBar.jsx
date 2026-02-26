import React from 'react';

export function TopBar({ step = 1, totalSteps = 4, status = 'not-started' }) {
  const statusLabels = {
    'not-started': 'Not Started',
    'in-progress': 'In Progress',
    'shipped': 'Shipped',
  };

  const badgeClass = `badge badge-${status.replace('_', '-')}`;

  return (
    <header className="top-bar">
      <div className="top-bar__brand">Job Notification App</div>
      <div className="top-bar__progress">
        Step {step} / {totalSteps}
      </div>
      <div className="top-bar__status">
        <span className={badgeClass}>{statusLabels[status]}</span>
      </div>
    </header>
  );
}
