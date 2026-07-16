import React from 'react';

export function RadioGroup({ className = '', value, onValueChange, children, ...props }) {
  return (
    <div className={className} role="radiogroup" {...props}>
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;
        return React.cloneElement(child, {
          ...child.props,
          onClick: (event) => {
            child.props.onClick?.(event);
            const newValue = child.props.value;
            if (newValue !== undefined) {
              onValueChange?.(newValue);
            }
          },
        });
      })}
    </div>
  );
}

export function RadioGroupItem({ value, checked, className = '', ...props }) {
  return (
    <span
      role="radio"
      aria-checked={checked}
      tabIndex={0}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-border bg-white text-primary ${className}`.trim()}
      data-value={value}
      {...props}
    >
      <span className={`h-2.5 w-2.5 rounded-full bg-primary ${checked ? 'opacity-100' : 'opacity-0'}`.trim()} />
    </span>
  );
}
