"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";
import PwaRegister from "@/components/PwaRegister";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <PwaRegister />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 2800,
          style: {
            background: "var(--bg-surface)",
            color: "var(--text-primary)",
            border: "1px solid var(--border)",
            borderRadius: "14px",
            fontSize: "14px",
            boxShadow: "0 12px 32px -10px rgba(3, 4, 94, 0.2)",
          },
        }}
      />
      {children}
    </ThemeProvider>
  );
}
