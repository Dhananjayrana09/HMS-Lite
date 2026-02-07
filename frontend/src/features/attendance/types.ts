/**
 * Attendance feature types.
 */

export type AttendanceStatus =
  | "present"
  | "absent"
  | "half_day"
  | "leave"
  | "late";

export interface Attendance {
  id: number;
  employee: number;
  employee_name: string;
  employee_id: string;
  date: string;
  status: AttendanceStatus;
  check_in_time: string | null;
  check_out_time: string | null;
  notes: string;
  created_at: string;
}

export interface CreateAttendanceDto {
  employee_id: number;
  date: string;
  status: AttendanceStatus;
  check_in_time?: string;
  check_out_time?: string;
  notes?: string;
}

export interface BulkAttendanceDto {
  date: string;
  attendance_records: Array<{
    employee_id: number;
    status: AttendanceStatus;
    notes?: string;
  }>;
}

export interface AttendanceSummary {
  employee_id: number;
  employee_name: string;
  total_days: number;
  present: number;
  absent: number;
  half_day: number;
  leave: number;
  late: number;
  attendance_rate: number;
}

export interface DashboardStats {
  total_employees: number;
  active_employees: number;
  today_present: number;
  today_absent: number;
  today_leave: number;
  attendance_rate: number;
  date: string;
}
