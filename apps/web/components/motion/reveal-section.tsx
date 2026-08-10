import { Reveal } from '@bestone/ui';
import type { ReactNode } from 'react';

export function RevealSection({ children }: { children: ReactNode }) {
  return <Reveal>{children}</Reveal>;
}
