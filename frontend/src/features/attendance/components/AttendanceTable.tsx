/**
 * Attendance table component.
 */

import { Table, Badge } from "@/components/ui";
import type { Attendance, AttendanceStatus } from "../types";

interface AttendanceTableProps {
  attendance: Attendance[];
  isLoading?: boolean;
}

const statusBadgeVariant: Record<
  AttendanceStatus,
  "success" | "error" | "warning" | "info" | "gray"
> = {
  present: "success",
  absent: "error",
  half_day: "warning",
  leave: "info",
  late: "warning",
};

const statusLabels: Record<AttendanceStatus, string> = {
  present: "Present",
  absent: "Absent",
  half_day: "Half Day",
  leave: "Leave",
  late: "Late",
};

export function AttendanceTable({
  attendance,
  isLoading,
}: AttendanceTableProps) {
  const columns = [
    {
      key: "date",
      header: "Date",
      render: (record: Attendance) => (
        <span className="font-medium text-gray-900">
          {new Date(record.date).toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          })}
        </span>
      ),
    },
    {
      key: "employee_name",
      header: "Employee",
      render: (record: Attendance) => (
        <div>
          <p className="font-medium text-gray-900">{record.employee_name}</p>
          <p className="text-sm text-gray-500">{record.employee_id}</p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (record: Attendance) => (
        <Badge variant={statusBadgeVariant[record.status]}>
          {statusLabels[record.status]}
        </Badge>
      ),
    },
    {
      key: "check_in_time",
      header: "Check In",
      render: (record: Attendance) => (
        <span className="text-gray-600">{record.check_in_time || "-"}</span>
      ),
    },
    {
      key: "check_out_time",
      header: "Check Out",
      render: (record: Attendance) => (
        <span className="text-gray-600">{record.check_out_time || "-"}</span>
      ),
    },
    {
      key: "notes",
      header: "Notes",
      render: (record: Attendance) => (
        <span className="text-gray-500 text-sm truncate max-w-xs block">
          {record.notes || "-"}
        </span>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      data={attendance}
      keyExtractor={(record) => record.id}
      isLoading={isLoading}
      emptyMessage="No attendance records found."
    />
  );
}
