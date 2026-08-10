import type { InputHTMLAttributes } from 'react';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className = '', ...props }: InputProps) {
  return (
    <input
      className={`min-h-12 w-full border border-border-subtle bg-surface px-4 text-base text-text-primary placeholder:text-text-secondary/70 transition-colors duration-300 ease-luxury-precise hover:border-accent-readable focus:border-accent-readable focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  );
}
