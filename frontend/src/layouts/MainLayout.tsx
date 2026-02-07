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
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <main className="ml-[260px] min-h-screen">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
