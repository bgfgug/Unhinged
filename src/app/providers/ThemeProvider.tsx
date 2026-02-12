import type { ReactNode } from 'react';

// Light-mode only – hospital readability
export function ThemeProvider({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-background text-foreground">{children}</div>;
}
