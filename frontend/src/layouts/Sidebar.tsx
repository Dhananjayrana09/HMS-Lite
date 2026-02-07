/**
 * Sidebar navigation component.
 */

import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  LogOut,
  Building2,
} from "lucide-react";
import { useAuth } from "@/features/auth/hooks/useAuth";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/employees", label: "Employees", icon: Users },
  { to: "/attendance", label: "Attendance", icon: CalendarCheck },
];

export function Sidebar() {
  const { logout, user } = useAuth();

  return (
    <aside className="sidebar flex flex-col">
      {/* ─────────────────────────────────────────────────────────────────
          LOGO SECTION
      ───────────────────────────────────────────────────────────────── */}
      <div className="h-16 flex items-center px-5 border-b border-white/10">
        <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center">
          <Building2 className="w-5 h-5 text-white" />
        </div>
        <div className="ml-3">
          <span className="text-base font-bold text-white tracking-tight">
            HRMS Lite
          </span>
          <span className="block text-xs text-slate-400 -mt-0.5">
            Workforce Management
          </span>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────
          NAVIGATION
      ───────────────────────────────────────────────────────────────── */}
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        <div className="px-3 mb-4">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Main Menu
          </span>
        </div>

        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `group flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-white/10 text-white shadow-lg shadow-brand-500/10"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div
                  className={`
                    w-8 h-8 rounded-lg flex items-center justify-center mr-3 transition-all
                    ${isActive ? "bg-brand-500 text-white" : "bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-slate-200"}
                  `}
                >
                  <item.icon className="w-4 h-4" />
                </div>
                {item.label}
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-400" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* ─────────────────────────────────────────────────────────────────
          USER SECTION
      ───────────────────────────────────────────────────────────────── */}
      <div className="p-3 border-t border-white/10">
        {/* User info */}
        <div className="flex items-center px-3 py-3 mb-2 rounded-lg bg-white/5">
          <div
            className="
              w-10 h-10 rounded-full bg-linear-to-br from-brand-400 to-brand-600
              flex items-center justify-center text-white font-semibold text-sm
              ring-2 ring-white/20
            "
          >
            {user?.first_name?.[0]?.toUpperCase() ||
              user?.email?.[0]?.toUpperCase() ||
              "U"}
          </div>
          <div className="ml-3 flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {user?.full_name || "Admin User"}
            </p>
            <p className="text-xs text-slate-400 truncate">
              {user?.email || "admin@hrms.com"}
            </p>
          </div>
        </div>

        {/* Logout button */}
        <button
          onClick={logout}
          className="
            w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium
            text-slate-400 hover:bg-red-500/10 hover:text-red-400
            transition-all duration-200
          "
        >
          <LogOut className="w-4 h-4 mr-3" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
