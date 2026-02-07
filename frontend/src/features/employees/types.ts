/**
 * Employee feature types.
 */

export interface Department {
  id: number;
  name: string;
  description: string;
  is_active: boolean;
  employee_count: number;
  created_at: string;
}

export interface Employee {
  id: number;
  employee_id: string;
  full_name: string;
  email: string;
  department: number | Department;
  department_name?: string;
  phone?: string;
  hire_date: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface EmployeeListItem {
  id: number;
  employee_id: string;
  full_name: string;
  email: string;
  department: number;
  department_name: string;
  hire_date: string;
  is_active: boolean;
}

export interface CreateEmployeeDto {
  employee_id: string;
  full_name: string;
  email: string;
  department_id: number;
  phone?: string;
  hire_date: string;
}

export interface UpdateEmployeeDto {
  full_name?: string;
  email?: string;
  department_id?: number;
  phone?: string;
  hire_date?: string;
  is_active?: boolean;
}
