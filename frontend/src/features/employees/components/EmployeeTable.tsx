/**
 * Employee table component.
 */

import { Trash2, User } from "lucide-react";
import { Table, Badge, Button } from "@/components/ui";
import type { EmployeeListItem } from "../types";

interface EmployeeTableProps {
  employees: EmployeeListItem[];
  isLoading?: boolean;
  onDelete?: (employee: EmployeeListItem) => void;
}

export function EmployeeTable({
  employees,
  isLoading,
  onDelete,
}: EmployeeTableProps) {
  const columns = [
    {
      key: "employee_id",
      header: "ID",
      render: (employee: EmployeeListItem) => (
        <span className="font-mono text-sm text-gray-600">
          {employee.employee_id}
        </span>
      ),
    },
    {
      key: "full_name",
      header: "Employee",
      render: (employee: EmployeeListItem) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
            <User className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <p className="font-medium text-gray-900">{employee.full_name}</p>
            <p className="text-sm text-gray-500">{employee.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "department_name",
      header: "Department",
      render: (employee: EmployeeListItem) => (
        <span className="text-gray-700">{employee.department_name}</span>
      ),
    },
    {
      key: "hire_date",
      header: "Hire Date",
      render: (employee: EmployeeListItem) => (
        <span className="text-gray-600">
          {new Date(employee.hire_date).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: "is_active",
      header: "Status",
      render: (employee: EmployeeListItem) => (
        <Badge variant={employee.is_active ? "success" : "gray"}>
          {employee.is_active ? "Active" : "Inactive"}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (employee: EmployeeListItem) => (
        <div className="flex justify-end">
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(employee)}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      data={employees}
      keyExtractor={(employee) => employee.id}
      isLoading={isLoading}
      emptyMessage="No employees found. Add your first employee to get started."
    />
  );
}
