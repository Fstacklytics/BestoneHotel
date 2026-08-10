import type { HTMLAttributes, ReactNode } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({ className = '', children, ...props }: CardProps) {
  return (
    <div
      className={`border border-border-subtle bg-surface-elevated/80 p-6 shadow-[0_24px_80px_rgba(34,26,20,0.06)] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
