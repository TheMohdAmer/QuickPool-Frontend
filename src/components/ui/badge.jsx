import React from 'react';

export function Badge({ className = '', children, ...props }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}
