import React from 'react';

export function Label({ className = '', children, ...props }) {
  return (
    <label className={`block text-sm font-medium text-foreground ${className}`.trim()} {...props}>
      {children}
    </label>
  );
}
