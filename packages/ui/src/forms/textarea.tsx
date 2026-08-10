import type { TextareaHTMLAttributes } from 'react';

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ className = '', ...props }: TextareaProps) {
  return (
    <textarea
      className={`min-h-32 w-full resize-y border border-border-subtle bg-surface px-4 py-3 text-base leading-7 text-text-primary placeholder:text-text-secondary/70 transition-colors duration-300 ease-luxury-precise hover:border-accent-readable focus:border-accent-readable focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  );
}
