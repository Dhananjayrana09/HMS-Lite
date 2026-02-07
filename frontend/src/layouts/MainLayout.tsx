/**
 * Main layout with sidebar and content area.
 */

import { type ReactNode } from "react";
import { Sidebar } from "./Sidebar";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Subtle gradient overlay */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(99, 102, 241, 0.03) 0%, transparent 50%)",
        }}
      />

      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <main className="main-content relative">
        <div className="animate-fade-in">{children}</div>
      </main>
    </div>
  );
}
