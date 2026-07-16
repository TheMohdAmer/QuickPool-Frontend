import React, { useState, useRef, useEffect } from 'react';

export function DropdownMenu({ children, className = '', ...props }) {
  return (
    <div className={`relative inline-block text-left ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

export function DropdownMenuTrigger({ asChild = false, children, ...props }) {
  if (!React.isValidElement(children)) return null;
  return React.cloneElement(children, {
    ...props,
    'aria-haspopup': 'menu',
    'aria-expanded': props['aria-expanded'] || false,
  });
}

export function DropdownMenuContent({ children, className = '', align = 'start', ...props }) {
  const alignClass = align === 'end' ? 'right-0' : 'left-0';
  return (
    <div
      className={`absolute z-50 mt-2 w-56 rounded-xl border border-border bg-white p-2 shadow-lg ${alignClass} ${className}`.trim()}
      role="menu"
      {...props}
    >
      {children}
    </div>
  );
}

export function DropdownMenuItem({ children, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`w-full rounded-lg px-3 py-2 text-left text-sm text-foreground transition hover:bg-muted ${className}`.trim()}
      role="menuitem"
      {...props}
    >
      {children}
    </button>
  );
}

export function DropdownMenuSeparator({ className = '', ...props }) {
  return <div className={`my-2 h-px bg-border ${className}`.trim()} {...props} />;
}

export function DropdownMenuLabel({ className = '', children, ...props }) {
  return (
    <div className={`px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}
