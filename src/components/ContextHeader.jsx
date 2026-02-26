import React from 'react';

export function ContextHeader({ title, subtext }) {
  return (
    <header className="context-header">
      <h1 className="context-header__title">{title}</h1>
      <p className="context-header__subtext">{subtext}</p>
    </header>
  );
}
