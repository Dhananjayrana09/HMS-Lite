/**
 * Auth layout for login/register pages.
 */

import { type ReactNode } from "react";
import { Building2 } from "lucide-react";

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-900 via-indigo-800 to-purple-900 px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm mb-4">
            <Building2 className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">HRMS Lite</h1>
          <p className="text-indigo-200 mt-2">
            Human Resource Management System
          </p>
        </div>

        {/* Content card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">{children}</div>

        {/* Footer */}
        <p className="text-center text-indigo-200 text-sm mt-8">
          © {new Date().getFullYear()} HRMS Lite. Built with ❤️
        </p>
      </div>
    </div>
  );
}
