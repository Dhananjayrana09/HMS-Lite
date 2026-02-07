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
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────────
          ANIMATED GRADIENT MESH BACKGROUND
      ───────────────────────────────────────────────────────────────── */}
      <div className="absolute inset-0 bg-gradient-mesh animate-gradient" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Noise texture */}
      <div className="absolute inset-0 noise" />

      {/* Floating orbs for depth */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl animate-pulse-soft" />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-700/20 rounded-full blur-3xl animate-pulse-soft"
        style={{ animationDelay: "1s" }}
      />

      {/* ─────────────────────────────────────────────────────────────────
          CONTENT
      ───────────────────────────────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-md px-4 py-12">
        {/* Logo */}
        <div className="text-center mb-8 animate-fade-in-down">
          <div
            className="
              inline-flex items-center justify-center w-16 h-16 rounded-2xl 
              bg-white/10 backdrop-blur-xl border border-white/20
              shadow-xl shadow-brand-500/20 mb-6
            "
          >
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            HRMS Lite
          </h1>
          <p className="text-brand-200 mt-2 text-sm">
            Human Resource Management System
          </p>
        </div>

        {/* Form card with glassmorphism */}
        <div
          className="
            glass rounded-2xl p-8 shadow-2xl shadow-black/20
            border border-white/20 animate-fade-in-up
          "
          style={{ animationDelay: "100ms" }}
        >
          {children}
        </div>

        {/* Footer */}
        <p
          className="text-center text-brand-200/60 text-sm mt-8 animate-fade-in"
          style={{ animationDelay: "200ms" }}
        >
          © {new Date().getFullYear()} HRMS Lite. Built with ❤️
        </p>
      </div>
    </div>
  );
}
