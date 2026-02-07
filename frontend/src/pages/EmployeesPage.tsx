/**
 * Employees page with table and add modal.
 */

import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { MainLayout, PageHeader } from "@/layouts";
import { Card, CardBody, Button, Select, Modal } from "@/components/ui";
import { PageSpinner, EmptyState } from "@/components/feedback";
import {
  EmployeeTable,
  EmployeeForm,
  useEmployees,
  useDepartments,
  useDeleteEmployee,
} from "@/features/employees";
import type { EmployeeListItem } from "@/features/employees/types";

export function EmployeesPage() {
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<EmployeeListItem | null>(
    null,
  );

  const { data: departments } = useDepartments();
  const {
    data: employeesData,
    isLoading,
    refetch,
  } = useEmployees({
    search: search || undefined,
    department: departmentFilter ? parseInt(departmentFilter, 10) : undefined,
  });
  const deleteEmployee = useDeleteEmployee();

  const departmentOptions = [
    { value: "", label: "All Departments" },
    ...(departments?.map((d) => ({ value: d.id, label: d.name })) || []),
  ];

  const handleDelete = async () => {
    if (deleteConfirm) {
      await deleteEmployee.mutateAsync(deleteConfirm.id);
      setDeleteConfirm(null);
    }
  };

  const employees = employeesData?.results || [];

  return (
    <MainLayout>
      <PageHeader
        title="Employees"
        description="Manage your organization's employees"
        action={
          <Button
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setIsAddModalOpen(true)}
          >
            Add Employee
          </Button>
        }
      />

      {/* Filters */}
      <Card className="mb-6">
        <CardBody className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search employees..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>
          <div className="w-48">
            <Select
              options={departmentOptions}
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              placeholder="All Departments"
            />
          </div>
        </CardBody>
      </Card>

      {/* Table */}
      <Card>
        {isLoading ? (
          <PageSpinner />
        ) : employees.length === 0 && !search && !departmentFilter ? (
          <EmptyState
            title="No employees yet"
            description="Get started by adding your first employee to the system."
            actionLabel="Add Employee"
            onAction={() => setIsAddModalOpen(true)}
          />
        ) : (
          <EmployeeTable
            employees={employees}
            isLoading={isLoading}
            onDelete={(employee) => setDeleteConfirm(employee)}
          />
        )}
      </Card>

      {/* Add Employee Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Employee"
        size="lg"
      >
        <EmployeeForm
          onSuccess={() => {
            setIsAddModalOpen(false);
            refetch();
          }}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Employee"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-gray-900">
              {deleteConfirm?.full_name}
            </span>
            ? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setDeleteConfirm(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDelete}
              isLoading={deleteEmployee.isPending}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </MainLayout>
  );
}
