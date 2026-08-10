import type { ReactNode } from 'react';

export interface FieldProps {
  label: string;
  htmlFor: string;
  description?: string;
  error?: string;
  children: ReactNode;
}

export function Field({ label, htmlFor, description, error, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={htmlFor}
        className="block text-sm font-medium tracking-[0.04em] text-text-primary"
      >
        {label}
      </label>
      {description ? <p className="text-sm leading-6 text-text-secondary">{description}</p> : null}
      {children}
      {error ? <p className="text-sm leading-6 text-[rgb(var(--color-error))]">{error}</p> : null}
    </div>
  );
}
