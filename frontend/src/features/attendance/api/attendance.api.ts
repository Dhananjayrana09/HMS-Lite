/**
 * Attendance API functions - pure HTTP, no React.
 */

import { apiClient } from "@/services/api";
import type { PaginatedResponse } from "@/types";
import type {
  Attendance,
  CreateAttendanceDto,
  BulkAttendanceDto,
  AttendanceSummary,
  DashboardStats,
} from "../types";

interface AttendanceFilters {
  employee?: number;
  date?: string;
  start_date?: string;
  end_date?: string;
  status?: string;
  page?: number;
  page_size?: number;
}

export const attendanceApi = {
  /**
   * Get paginated attendance records.
   */
  getAll: async (
    filters?: AttendanceFilters,
  ): Promise<PaginatedResponse<Attendance>> => {
    const { data } = await apiClient.get<PaginatedResponse<Attendance>>(
      "/attendance/",
      {
        params: filters,
      },
    );
    return data;
  },

  /**
   * Get attendance record by ID.
   */
  getById: async (id: number): Promise<Attendance> => {
    const { data } = await apiClient.get<Attendance>(`/attendance/${id}/`);
    return data;
  },

  /**
   * Create a single attendance record.
   */
  create: async (attendance: CreateAttendanceDto): Promise<Attendance> => {
    const { data } = await apiClient.post<Attendance>(
      "/attendance/",
      attendance,
    );
    return data;
  },

  /**
   * Bulk mark attendance for multiple employees.
   */
  bulkMark: async (
    bulkData: BulkAttendanceDto,
  ): Promise<{ created: number; updated: number }> => {
    const { data } = await apiClient.post("/attendance/bulk_mark/", bulkData);
    return data;
  },

  /**
   * Get employee attendance summary.
   */
  getSummary: async (filters?: {
    start_date?: string;
    end_date?: string;
  }): Promise<AttendanceSummary[]> => {
    const { data } = await apiClient.get<AttendanceSummary[]>(
      "/attendance/summary/",
      {
        params: filters,
      },
    );
    return data;
  },

  /**
   * Update attendance record.
   */
  update: async (
    id: number,
    attendance: Partial<CreateAttendanceDto>,
  ): Promise<Attendance> => {
    const { data } = await apiClient.patch<Attendance>(
      `/attendance/${id}/`,
      attendance,
    );
    return data;
  },

  /**
   * Delete attendance record.
   */
  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/attendance/${id}/`);
  },
};

export const dashboardApi = {
  /**
   * Get dashboard stats.
   */
  getStats: async (): Promise<DashboardStats> => {
    const { data } = await apiClient.get<DashboardStats>(
      "/attendance/dashboard/",
    );
    return data;
  },

  /**
   * Get weekly attendance trends.
   */
  getWeeklyStats: async (): Promise<
    Array<{
      date: string;
      present: number;
      absent: number;
    }>
  > => {
    const { data } = await apiClient.get("/attendance/weekly/");
    return data;
  },

  /**
   * Get department attendance counts.
   */
  getDepartmentStats: async (): Promise<
    Array<{
      department: string;
      total: number;
      present: number;
    }>
  > => {
    const { data } = await apiClient.get("/attendance/departments/");
    return data;
  },
};
