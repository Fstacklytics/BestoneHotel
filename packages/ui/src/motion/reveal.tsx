'use client';

import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';

export interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export function Reveal({
  children,
  threshold = 0.18,
  rootMargin = '0px 0px -8% 0px',
  once = true,
  className = '',
  ...props
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return undefined;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [once, rootMargin, threshold]);

  return (
    <div
      ref={ref}
      data-reveal="true"
      data-visible={visible ? 'true' : 'false'}
      className={className}
      {...props}
    >
      {children}
    </div>
  );
}
