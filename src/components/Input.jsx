import React from 'react';

export function Input({ label, id, ...props }) {
  const inputId = id || `input-${Math.random().toString(36).slice(2, 9)}`;
  return (
    <div>
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
        </label>
      )}
      <input id={inputId} className="input" {...props} />
    </div>
  );
}
