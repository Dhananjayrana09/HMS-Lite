/**
 * React Query hooks for attendance feature.
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { attendanceApi, dashboardApi } from "../api";
import type { CreateAttendanceDto, BulkAttendanceDto } from "../types";
import { getErrorMessage } from "@/services/api";

// Query keys
export const attendanceKeys = {
  all: ["attendance"] as const,
  lists: () => [...attendanceKeys.all, "list"] as const,
  list: (filters: Record<string, unknown>) => [...attendanceKeys.lists(), filters] as const,
  summary: () => [...attendanceKeys.all, "summary"] as const,
};

export const dashboardKeys = {
  all: ["dashboard"] as const,
  stats: () => [...dashboardKeys.all, "stats"] as const,
  weekly: () => [...dashboardKeys.all, "weekly"] as const,
  departments: () => [...dashboardKeys.all, "departments"] as const,
};

// Attendance hooks
export function useAttendance(filters?: {
  employee?: number;
  date?: string;
  start_date?: string;
  end_date?: string;
  page?: number;
  page_size?: number;
}) {
  return useQuery({
    queryKey: attendanceKeys.list(filters || {}),
    queryFn: () => attendanceApi.getAll(filters),
  });
}

export function useAttendanceSummary(filters?: { start_date?: string; end_date?: string }) {
  return useQuery({
    queryKey: [...attendanceKeys.summary(), filters],
    queryFn: () => attendanceApi.getSummary(filters),
  });
}

export function useMarkAttendance() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateAttendanceDto) => attendanceApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: attendanceKeys.all });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      toast.success("Attendance marked successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useBulkMarkAttendance() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: BulkAttendanceDto) => attendanceApi.bulkMark(data),
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: attendanceKeys.all });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      toast.success(`Attendance marked: ${result.created} created, ${result.updated} updated`);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

// Dashboard hooks
export function useDashboardStats() {
  return useQuery({
    queryKey: dashboardKeys.stats(),
    queryFn: () => dashboardApi.getStats(),
    refetchInterval: 60000, // Refetch every minute
  });
}

export function useWeeklyStats() {
  return useQuery({
    queryKey: dashboardKeys.weekly(),
    queryFn: () => dashboardApi.getWeeklyStats(),
  });
}

export function useDepartmentStats() {
  return useQuery({
    queryKey: dashboardKeys.departments(),
    queryFn: () => dashboardApi.getDepartmentStats(),
  });
}
