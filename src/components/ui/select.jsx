import React from 'react';

export function Select({ className = '', value, onValueChange, children, ...props }) {
  return (
    <div className={`relative ${className}`.trim()} {...props}>
      <select
        value={value}
        onChange={(event) => onValueChange?.(event.target.value)}
        className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 appearance-none"
      >
        {children}
      </select>
      <span className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-muted-foreground">▾</span>
    </div>
  );
}

export function SelectTrigger({ className = '', children, ...props }) {
  return (
    <div className={`rounded-xl border border-border bg-transparent px-4 py-3 text-sm text-foreground ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

export function SelectValue({ className = '', children, ...props }) {
  return (
    <span className={`text-sm ${className}`.trim()} {...props}>
      {children}
    </span>
  );
}

export function SelectContent({ className = '', children, ...props }) {
  return (
    <div className={`absolute z-20 mt-1 w-full overflow-hidden rounded-xl border border-border bg-white shadow-lg ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

export function SelectItem({ className = '', children, ...props }) {
  return (
    <div className={`cursor-pointer px-4 py-2 text-sm text-foreground hover:bg-muted ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}
