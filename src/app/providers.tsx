"use client";

import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';
import PwaRegister from '@/components/PwaRegister';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <PwaRegister />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--bg-surface)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-strong)',
            borderRadius: '12px',
            fontSize: '14px',
            boxShadow: 'var(--shadow-card)',
          },
        }}
      />
      {children}
    </ThemeProvider>
  );
}
