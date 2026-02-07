/**
 * Dashboard Page - Modern SaaS-style design
 * Inspired by Stripe, Linear, and Notion dashboards.
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  UserCheck,
  UserX,
  Calendar,
  ClipboardCheck,
  UserPlus,
  TrendingUp,
  Building2,
  Clock,
} from "lucide-react";
import { MainLayout } from "@/layouts";
import {
  Button,
  Modal,
  MetricCard,
  SectionCard,
  ActionItem,
  ProgressRow,
} from "@/components/ui";
import { PageSpinner } from "@/components/feedback";
import {
  useDashboardStats,
  useDepartmentStats,
  MarkAttendanceForm,
} from "@/features/attendance";
import { useEmployeeStats, useDepartments } from "@/features/employees";

// ============================================================================
// MAIN DASHBOARD PAGE
// ============================================================================

export function DashboardPage() {
  const navigate = useNavigate();
  const [isMarkAttendanceOpen, setIsMarkAttendanceOpen] = useState(false);

  // Data hooks
  const { data: dashboardStats, isLoading: isLoadingDashboard } =
    useDashboardStats();
  const { data: employeeStats, isLoading: isLoadingEmployees } =
    useEmployeeStats();
  const { data: departmentStats, isLoading: isLoadingDepts } =
    useDepartmentStats();
  const { data: departments } = useDepartments();

  const isLoading = isLoadingDashboard || isLoadingEmployees;

  // Calculated values
  const totalEmployees = employeeStats?.total || 0;
  const activeEmployees = employeeStats?.active || 0;
  const presentToday = dashboardStats?.today_present || 0;
  const absentToday = dashboardStats?.today_absent || 0;
  const onLeave = dashboardStats?.today_leave || 0;
  const attendanceRate =
    totalEmployees > 0 ? Math.round((presentToday / totalEmployees) * 100) : 0;

  // Format today's date nicely
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  if (isLoading) {
    return (
      <MainLayout>
        <PageSpinner />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
        {/* ================================================================
            PAGE HEADER
        ================================================================ */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
            <p className="text-gray-500 mt-1 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {today}
            </p>
          </div>
          <Button onClick={() => setIsMarkAttendanceOpen(true)}>
            <ClipboardCheck className="w-4 h-4 mr-2" />
            Mark Attendance
          </Button>
        </header>

        {/* ================================================================
            KPI METRICS ROW
        ================================================================ */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            label="Total Employees"
            value={totalEmployees}
            helper={`${activeEmployees} active`}
            icon={<Users className="w-5 h-5" />}
            accent="blue"
          />
          <MetricCard
            label="Present Today"
            value={presentToday}
            helper={`${attendanceRate}% attendance`}
            icon={<UserCheck className="w-5 h-5" />}
            accent="green"
          />
          <MetricCard
            label="Absent Today"
            value={absentToday}
            icon={<UserX className="w-5 h-5" />}
            accent="rose"
          />
          <MetricCard
            label="On Leave"
            value={onLeave}
            icon={<Calendar className="w-5 h-5" />}
            accent="violet"
          />
        </section>

        {/* ================================================================
            MAIN CONTENT GRID - Two Column Layout
        ================================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT COLUMN - Quick Actions */}
          <div className="lg:col-span-5 space-y-6">
            <SectionCard title="Quick Actions">
              <div className="space-y-3">
                <ActionItem
                  title="Mark Attendance"
                  description="Record today's attendance"
                  icon={<ClipboardCheck className="w-5 h-5" />}
                  onClick={() => setIsMarkAttendanceOpen(true)}
                  variant="primary"
                />
                <ActionItem
                  title="Add Employee"
                  description="Register a new team member"
                  icon={<UserPlus className="w-5 h-5" />}
                  onClick={() => navigate("/employees?action=add")}
                />
                <ActionItem
                  title="View Reports"
                  description="Check attendance history"
                  icon={<TrendingUp className="w-5 h-5" />}
                  onClick={() => navigate("/attendance")}
                />
              </div>
            </SectionCard>

            {/* Today's Overview Card */}
            <SectionCard
              title="Today's Overview"
              badge={
                <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-md">
                  Live
                </span>
              }
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-sm text-gray-600">Present</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-900">
                    {presentToday}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-rose-500" />
                    <span className="text-sm text-gray-600">Absent</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-900">
                    {absentToday}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-violet-500" />
                    <span className="text-sm text-gray-600">On Leave</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-900">
                    {onLeave}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      Attendance Rate
                    </span>
                  </div>
                  <span
                    className={`text-sm font-bold ${
                      attendanceRate >= 80
                        ? "text-emerald-600"
                        : attendanceRate >= 50
                          ? "text-amber-600"
                          : "text-rose-600"
                    }`}
                  >
                    {attendanceRate}%
                  </span>
                </div>
              </div>
            </SectionCard>
          </div>

          {/* RIGHT COLUMN - Department Attendance */}
          <div className="lg:col-span-7">
            <SectionCard
              title="Department Attendance"
              badge={
                <span className="px-2 py-1 text-xs font-medium bg-blue-50 text-blue-600 rounded-md">
                  Today
                </span>
              }
              action={
                <button
                  onClick={() => navigate("/attendance")}
                  className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  View all →
                </button>
              }
            >
              {isLoadingDepts ? (
                <div className="py-12 text-center text-gray-400">
                  Loading...
                </div>
              ) : departmentStats && departmentStats.length > 0 ? (
                <div className="divide-y divide-gray-100">
                  {departmentStats.map((dept) => (
                    <ProgressRow
                      key={dept.department}
                      label={dept.department}
                      current={dept.present}
                      total={dept.total}
                      icon={<Building2 className="w-4 h-4" />}
                      color="blue"
                    />
                  ))}
                </div>
              ) : departments && departments.length > 0 ? (
                <div className="divide-y divide-gray-100">
                  {departments.map((dept) => (
                    <ProgressRow
                      key={dept.id}
                      label={dept.name}
                      current={0}
                      total={dept.employee_count || 0}
                      icon={<Building2 className="w-4 h-4" />}
                      color="blue"
                    />
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 font-medium">
                    No departments yet
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    Add departments to see attendance breakdown
                  </p>
                </div>
              )}
            </SectionCard>
          </div>
        </div>

        {/* ================================================================
            SUMMARY BANNER
        ================================================================ */}
        <section className="bg-linear-to-r from-indigo-600 to-indigo-700 rounded-2xl p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Today's Summary
              </h2>
              <p className="text-indigo-200 mt-1 max-w-lg">
                {presentToday} of {totalEmployees} employees are present (
                {attendanceRate}% attendance rate)
              </p>
            </div>
            <div className="flex gap-8 lg:gap-12">
              <div className="text-center">
                <p className="text-3xl font-bold text-white">
                  {departments?.length || 0}
                </p>
                <p className="text-xs text-indigo-200 mt-1 uppercase tracking-wide">
                  Departments
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white">
                  {attendanceRate}%
                </p>
                <p className="text-xs text-indigo-200 mt-1 uppercase tracking-wide">
                  Attendance
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white">
                  {totalEmployees}
                </p>
                <p className="text-xs text-indigo-200 mt-1 uppercase tracking-wide">
                  Employees
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ================================================================
          MARK ATTENDANCE MODAL
      ================================================================ */}
      <Modal
        isOpen={isMarkAttendanceOpen}
        onClose={() => setIsMarkAttendanceOpen(false)}
        title="Mark Attendance"
      >
        <MarkAttendanceForm onSuccess={() => setIsMarkAttendanceOpen(false)} />
      </Modal>
    </MainLayout>
  );
}
