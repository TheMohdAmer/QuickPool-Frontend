import React from 'react';

export function Dialog({ children, open, onOpenChange }) {
  return (
    <div className={`${open ? 'block' : 'hidden'} fixed inset-0 z-50 flex items-center justify-center`}>
      <div className="fixed inset-0 bg-black/40" onClick={() => onOpenChange?.(false)} />
      {children}
    </div>
  );
}

export function DialogContent({ className = '', children, ...props }) {
  return (
    <div
      className={`relative z-10 mx-4 w-full max-w-3xl rounded-3xl bg-white p-6 shadow-2xl ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

export function DialogHeader({ className = '', children, ...props }) {
  return (
    <div className={`mb-4 ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

export function DialogTitle({ className = '', children, ...props }) {
  return (
    <h2 className={`text-2xl font-semibold ${className}`.trim()} {...props}>
      {children}
    </h2>
  );
}

export function DialogDescription({ className = '', children, ...props }) {
  return (
    <p className={`mt-2 text-sm text-muted-foreground ${className}`.trim()} {...props}>
      {children}
    </p>
  );
}

export function DialogFooter({ className = '', children, ...props }) {
  return (
    <div className={`mt-6 flex flex-wrap items-center justify-end gap-3 ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}
