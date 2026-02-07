/**
 * Attendance page with premium styling and modal.
 */

import { useState } from "react";
import { Plus, ClipboardList } from "lucide-react";
import { MainLayout } from "@/layouts";
import { Card, CardBody, Button, Select, Modal, Pagination } from "@/components/ui";
import { PageSpinner, EmptyState } from "@/components/feedback";
import { AttendanceTable, MarkAttendanceForm, useAttendance } from "@/features/attendance";
import { useEmployees } from "@/features/employees";

const PAGE_SIZE = 10;

export function AttendancePage() {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [employeeFilter, setEmployeeFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isMarkModalOpen, setIsMarkModalOpen] = useState(false);

  const { data: employeesData } = useEmployees();
  const {
    data: attendanceData,
    isLoading,
    refetch,
  } = useAttendance({
    date: date || undefined,
    employee: employeeFilter ? parseInt(employeeFilter, 10) : undefined,
    page: currentPage,
    page_size: PAGE_SIZE,
  });

  const employeeOptions = [
    { value: "", label: "All Employees" },
    ...(employeesData?.results.map((e) => ({
      value: e.id,
      label: `${e.full_name} (${e.employee_id})`,
    })) || []),
  ];

  // Reset to page 1 when filters change
  const handleDateChange = (value: string) => {
    setDate(value);
    setCurrentPage(1);
  };

  const handleEmployeeChange = (value: string) => {
    setEmployeeFilter(value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setDate(new Date().toISOString().split("T")[0]);
    setEmployeeFilter("");
    setCurrentPage(1);
  };

  const attendance = attendanceData?.results || [];
  const totalCount = attendanceData?.count || 0;

  return (
    <MainLayout>
      <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Attendance</h1>
            <p className="text-slate-500 mt-1">Track and manage daily attendance</p>
          </div>
          <Button leftIcon={<Plus className="w-4 h-4" />} onClick={() => setIsMarkModalOpen(true)}>
            Mark Attendance
          </Button>
        </header>

        {/* Filters */}
        <Card>
          <CardBody className="flex flex-wrap gap-4 items-end">
            <div className="w-48">
              <label className="label">Date</label>
              <div className="relative">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => handleDateChange(e.target.value)}
                  className="input pl-10"
                />
              </div>
            </div>
            <div className="w-64">
              <label className="label">Employee</label>
              <Select
                options={employeeOptions}
                value={employeeFilter}
                onChange={(e) => handleEmployeeChange(e.target.value)}
                placeholder="All Employees"
              />
            </div>
            <div className="flex-1" />
            <Button variant="secondary" onClick={handleResetFilters}>
              Reset Filters
            </Button>
          </CardBody>
        </Card>

        {/* Table */}
        <Card>
          {isLoading ? (
            <PageSpinner />
          ) : attendance.length === 0 ? (
            <EmptyState
              title="No attendance records"
              description={`No attendance records found for ${new Date(date).toLocaleDateString()}.`}
              actionLabel="Mark Attendance"
              onAction={() => setIsMarkModalOpen(true)}
              icon={<ClipboardList className="w-12 h-12" />}
            />
          ) : (
            <>
              <AttendanceTable attendance={attendance} isLoading={isLoading} />
              <Pagination
                currentPage={currentPage}
                totalItems={totalCount}
                pageSize={PAGE_SIZE}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </Card>

        {/* Mark Attendance Modal */}
        <Modal
          isOpen={isMarkModalOpen}
          onClose={() => setIsMarkModalOpen(false)}
          title="Mark Attendance"
          size="md"
        >
          <MarkAttendanceForm
            onSuccess={() => {
              setIsMarkModalOpen(false);
              refetch();
            }}
            onCancel={() => setIsMarkModalOpen(false)}
          />
        </Modal>
      </div>
    </MainLayout>
  );
}
