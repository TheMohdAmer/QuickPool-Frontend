import React from "react";

export function Input({ className = "", ...props }) {
  return (
    <input
      className={`w-full max-w-sm sm:h-10 h-9 rounded-xl border border-border bg-white px-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10 ${className}`.trim()}
      {...props}
    />
  );
}