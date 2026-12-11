export function Select({
  className = "",
  value,
  onValueChange,
  children,
  ...props
}) {
  return (
    <select
      value={value}
      onChange={(event) => onValueChange?.(event.target.value)}
      className={`w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 ${className}`.trim()}
      {...props}
    >
      {children}
    </select>
  );
}

export function SelectItem({ children, ...props }) {
  return <option {...props}>{children}</option>;
}
