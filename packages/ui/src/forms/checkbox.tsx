import type { InputHTMLAttributes, ReactNode } from 'react';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: ReactNode;
}

export function Checkbox({ label, className = '', ...props }: CheckboxProps) {
  return (
    <label className="flex items-start gap-3 text-sm leading-6 text-text-secondary">
      <input
        type="checkbox"
        className={`mt-1 h-4 w-4 accent-[rgb(var(--color-accent-readable))] ${className}`}
        {...props}
      />
      <span>{label}</span>
    </label>
  );
}
