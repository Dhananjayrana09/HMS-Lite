/**
 * Employees page .
 */

import { useState } from "react";
import { Plus, Search, Users, AlertCircle } from "lucide-react";
import { MainLayout } from "@/layouts";
import { Card, CardBody, Button, Select, Modal, Pagination } from "@/components/ui";
import { PageSpinner, EmptyState } from "@/components/feedback";
import {
  EmployeeTable,
  EmployeeForm,
  useEmployees,
  useDepartments,
  useDeleteEmployee,
} from "@/features/employees";
import { useDebounce } from "@/hooks/useDebounce";
import type { EmployeeListItem } from "@/features/employees/types";

const PAGE_SIZE = 10;

export function EmployeesPage() {
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<EmployeeListItem | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // Debounce search for performance (300ms delay)
  const debouncedSearch = useDebounce(search, 300);

  const { data: departments } = useDepartments();
  const {
    data: employeesData,
    isLoading,
    refetch,
  } = useEmployees({
    search: debouncedSearch || undefined,
    department: departmentFilter ? parseInt(departmentFilter, 10) : undefined,
    page: currentPage,
    page_size: PAGE_SIZE,
  });
  const deleteEmployee = useDeleteEmployee();

  const departmentOptions = [
    { value: "", label: "All Departments" },
    ...(departments?.map((d) => ({ value: d.id, label: d.name })) || []),
  ];

  // Reset to page 1 when filters change
  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleDepartmentChange = (value: string) => {
    setDepartmentFilter(value);
    setCurrentPage(1);
  };

  const handleDelete = async () => {
    if (!deleteConfirm) return;

    setDeleteError(null);

    try {
      await deleteEmployee.mutateAsync(deleteConfirm.id);
      setDeleteConfirm(null);
      // Refetch to update the list
      refetch();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to delete employee. Please try again.";
      setDeleteError(message);
    }
  };

  const handleCloseDeleteModal = () => {
    setDeleteConfirm(null);
    setDeleteError(null);
  };

  const employees = employeesData?.results || [];
  const totalCount = employeesData?.count || 0;

  return (
    <MainLayout>
      <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Employees</h1>
            <p className="text-slate-500 mt-1">Manage your organization's employees</p>
          </div>
          <Button leftIcon={<Plus className="w-4 h-4" />} onClick={() => setIsAddModalOpen(true)}>
            Add Employee
          </Button>
        </header>

        {/* Filters */}
        <Card>
          <CardBody className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search employees..."
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="input"
                  style={{ paddingLeft: "2.5rem" }}
                />
              </div>
            </div>
            <div className="w-48">
              <Select
                options={departmentOptions}
                value={departmentFilter}
                onChange={(e) => handleDepartmentChange(e.target.value)}
                placeholder="All Departments"
              />
            </div>
          </CardBody>
        </Card>

        {/* Table */}
        <Card>
          {isLoading ? (
            <PageSpinner />
          ) : employees.length === 0 && !debouncedSearch && !departmentFilter ? (
            <EmptyState
              title="No employees yet"
              description="Get started by adding your first employee to the system."
              actionLabel="Add Employee"
              onAction={() => setIsAddModalOpen(true)}
              icon={<Users className="w-12 h-12" />}
            />
          ) : employees.length === 0 ? (
            <EmptyState
              title="No results found"
              description="Try adjusting your search or filter criteria."
              icon={<Search className="w-12 h-12" />}
            />
          ) : (
            <>
              <EmployeeTable
                employees={employees}
                isLoading={isLoading}
                onDelete={(employee) => setDeleteConfirm(employee)}
              />
              <Pagination
                currentPage={currentPage}
                totalItems={totalCount}
                pageSize={PAGE_SIZE}
                onPageChange={setCurrentPage}
              />
            </>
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
        <Modal isOpen={!!deleteConfirm} onClose={handleCloseDeleteModal} title="Delete Employee">
          <div className="space-y-4">
            {/* Error message */}
            {deleteError && (
              <div
                className="flex items-center gap-3 p-4 rounded-lg bg-red-50 border border-red-100 text-red-700 text-sm"
                role="alert"
              >
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{deleteError}</span>
              </div>
            )}

            <p className="text-slate-600">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-slate-900">{deleteConfirm?.full_name}</span>? This
              action cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <Button
                variant="secondary"
                onClick={handleCloseDeleteModal}
                disabled={deleteEmployee.isPending}
              >
                Cancel
              </Button>
              <Button variant="danger" onClick={handleDelete} isLoading={deleteEmployee.isPending}>
                Delete
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </MainLayout>
  );
}
