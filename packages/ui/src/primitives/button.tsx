import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonTone = 'primary' | 'secondary' | 'ghost';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: ButtonTone;
  children: ReactNode;
}

const toneClasses: Record<ButtonTone, string> = {
  primary:
    'border border-accent-readable bg-accent-readable text-white hover:bg-accent transition-colors duration-300 ease-luxury-shift',
  secondary:
    'border border-border-subtle bg-transparent text-text-primary hover:border-accent-readable transition-colors duration-300 ease-luxury-shift',
  ghost:
    'border border-transparent bg-transparent text-text-secondary hover:text-accent-readable transition-colors duration-300 ease-luxury-shift',
};

export function Button({ tone = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center px-5 text-sm font-medium tracking-[0.12em] uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-readable disabled:cursor-not-allowed disabled:opacity-50 ${toneClasses[tone]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
