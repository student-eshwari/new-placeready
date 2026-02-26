import React from 'react';

export function SidePanel({ title, children }) {
  return (
    <aside className="side-panel">
      <h3 className="side-panel__section-title">{title}</h3>
      {children}
    </aside>
  );
}
