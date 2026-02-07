/**
 * Attendance page with table and mark attendance modal.
 */

import { useState } from "react";
import { Plus, Calendar } from "lucide-react";
import { MainLayout, PageHeader } from "@/layouts";
import { Card, CardBody, Button, Select, Modal } from "@/components/ui";
import { PageSpinner, EmptyState } from "@/components/feedback";
import {
  AttendanceTable,
  MarkAttendanceForm,
  useAttendance,
} from "@/features/attendance";
import { useEmployees } from "@/features/employees";

export function AttendancePage() {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [employeeFilter, setEmployeeFilter] = useState("");
  const [isMarkModalOpen, setIsMarkModalOpen] = useState(false);

  const { data: employeesData } = useEmployees();
  const {
    data: attendanceData,
    isLoading,
    refetch,
  } = useAttendance({
    date: date || undefined,
    employee: employeeFilter ? parseInt(employeeFilter, 10) : undefined,
  });

  const employeeOptions = [
    { value: "", label: "All Employees" },
    ...(employeesData?.results.map((e) => ({
      value: e.id,
      label: `${e.full_name} (${e.employee_id})`,
    })) || []),
  ];

  const attendance = attendanceData?.results || [];

  return (
    <MainLayout>
      <PageHeader
        title="Attendance"
        description="Track and manage daily attendance"
        action={
          <Button
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setIsMarkModalOpen(true)}
          >
            Mark Attendance
          </Button>
        }
      />

      {/* Filters */}
      <Card className="mb-6">
        <CardBody className="flex flex-wrap gap-4">
          <div className="w-48">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>
          <div className="w-64">
            <Select
              options={employeeOptions}
              value={employeeFilter}
              onChange={(e) => setEmployeeFilter(e.target.value)}
              placeholder="All Employees"
            />
          </div>
          <div className="flex-1" />
          <Button
            variant="secondary"
            onClick={() => {
              setDate(new Date().toISOString().split("T")[0]);
              setEmployeeFilter("");
            }}
          >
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
          />
        ) : (
          <AttendanceTable attendance={attendance} isLoading={isLoading} />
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
    </MainLayout>
  );
}
