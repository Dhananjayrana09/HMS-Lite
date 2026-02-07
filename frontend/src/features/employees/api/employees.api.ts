/**
 * Employees API functions - pure HTTP, no React.
 */

import { apiClient } from "@/services/api";
import type { PaginatedResponse } from "@/types";
import type {
  Department,
  Employee,
  EmployeeListItem,
  CreateEmployeeDto,
  UpdateEmployeeDto,
} from "../types";

interface EmployeeFilters {
  department?: number;
  is_active?: boolean;
  search?: string;
  page?: number;
  page_size?: number;
}

export const employeesApi = {
  /**
   * Get paginated list of employees.
   */
  getAll: async (
    filters?: EmployeeFilters,
  ): Promise<PaginatedResponse<EmployeeListItem>> => {
    const { data } = await apiClient.get<PaginatedResponse<EmployeeListItem>>(
      "/employees/",
      {
        params: filters,
      },
    );
    return data;
  },

  /**
   * Get employee by ID.
   */
  getById: async (id: number): Promise<Employee> => {
    const { data } = await apiClient.get<Employee>(`/employees/${id}/`);
    return data;
  },

  /**
   * Create a new employee.
   */
  create: async (employee: CreateEmployeeDto): Promise<Employee> => {
    const { data } = await apiClient.post<Employee>("/employees/", employee);
    return data;
  },

  /**
   * Update an employee.
   */
  update: async (
    id: number,
    employee: UpdateEmployeeDto,
  ): Promise<Employee> => {
    const { data } = await apiClient.patch<Employee>(
      `/employees/${id}/`,
      employee,
    );
    return data;
  },

  /**
   * Delete an employee (soft delete by default).
   */
  delete: async (id: number, hard?: boolean): Promise<void> => {
    await apiClient.delete(`/employees/${id}/`, {
      params: hard ? { hard: "true" } : undefined,
    });
  },

  /**
   * Get employee statistics.
   */
  getStats: async (): Promise<{
    total: number;
    active: number;
    inactive: number;
    by_department: Array<{ id: number; name: string; count: number }>;
  }> => {
    const { data } = await apiClient.get("/employees/stats/");
    return data;
  },
};

export const departmentsApi = {
  /**
   * Get all departments.
   */
  getAll: async (): Promise<Department[]> => {
    const { data } = await apiClient.get<Department[]>(
      "/employees/departments/",
    );
    return data;
  },

  /**
   * Get department by ID.
   */
  getById: async (id: number): Promise<Department> => {
    const { data } = await apiClient.get<Department>(
      `/employees/departments/${id}/`,
    );
    return data;
  },

  /**
   * Create a department.
   */
  create: async (department: {
    name: string;
    description?: string;
  }): Promise<Department> => {
    const { data } = await apiClient.post<Department>(
      "/employees/departments/",
      department,
    );
    return data;
  },
};
