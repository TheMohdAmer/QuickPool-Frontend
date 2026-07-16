import React from 'react';

export function Table({ className = '', children, ...props }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-border bg-white shadow-sm ${className}`.trim()} {...props}>
      <table className="min-w-full divide-y divide-border text-left text-sm">{children}</table>
    </div>
  );
}

export function TableHeader({ className = '', children, ...props }) {
  return (
    <thead className={`${className}`.trim()} {...props}>
      {children}
    </thead>
  );
}

export function TableBody({ className = '', children, ...props }) {
  return (
    <tbody className={`${className} divide-y divide-border`} {...props}>
      {children}
    </tbody>
  );
}

export function TableRow({ className = '', children, ...props }) {
  return (
    <tr className={`${className}`.trim()} {...props}>
      {children}
    </tr>
  );
}

export function TableHead({ className = '', children, ...props }) {
  return (
    <th
      scope="col"
      className={`px-4 py-4 text-left text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground ${className}`.trim()}
      {...props}
    >
      {children}
    </th>
  );
}

export function TableCell({ className = '', children, ...props }) {
  return (
    <td className={`px-4 py-4 ${className}`.trim()} {...props}>
      {children}
    </td>
  );
}
