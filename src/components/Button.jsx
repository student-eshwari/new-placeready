import React from 'react';

export function Button({ variant = 'primary', children, ...props }) {
  const className = variant === 'secondary' ? 'btn btn-secondary' : 'btn btn-primary';
  return (
    <button type="button" className={className} {...props}>
      {children}
    </button>
  );
}
