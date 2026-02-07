/**
 * Mark attendance form component.
 */

import { useState } from "react";
import { Button, Input, Select } from "@/components/ui";
import { useEmployees } from "@/features/employees";
import { useMarkAttendance, useAttendance } from "../hooks";
import { getErrorMessage, getFieldErrors } from "@/services/api";
import type { AttendanceStatus } from "../types";
import type { Employee } from "@/features/employees/types";

const statusOptions = [
  { value: "present", label: "Present" },
  { value: "absent", label: "Absent" },
  { value: "half_day", label: "Half Day" },
  { value: "leave", label: "Leave" },
  { value: "late", label: "Late" },
];

// Statuses that should not have check-in/check-out times
const STATUS_WITHOUT_TIMES: AttendanceStatus[] = ["absent", "leave"];

interface MarkAttendanceFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function MarkAttendanceForm({
  onSuccess,
  onCancel,
}: MarkAttendanceFormProps) {
  const { data: employeesData } = useEmployees();
  const markAttendance = useMarkAttendance();

  const [formData, setFormData] = useState({
    employee: "",
    date: new Date().toISOString().split("T")[0],
    status: "present" as AttendanceStatus,
    check_in_time: "",
    check_out_time: "",
    notes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Fetch attendance for the selected date to prevent double marking
  const { data: dailyAttendance } = useAttendance({
    date: formData.date,
  });

  const employeeOptions =
    employeesData?.results.map((emp: Employee) => {
      // Check if employee already has an attendance record for this date
      const isAlreadyMarked = dailyAttendance?.results.some(
        (record) => record.employee === emp.id,
      );

      return {
        value: emp.id,
        label: `${emp.full_name} (${emp.employee_id})${isAlreadyMarked ? " - Already marked" : ""}`,
        disabled: isAlreadyMarked,
      };
    }) || [];

  // Check if times should be disabled based on status
  const isTimeDisabled = STATUS_WITHOUT_TIMES.includes(formData.status);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const newData = { ...prev, [name]: value };

      // Clear times when switching to absent/leave status
      if (
        name === "status" &&
        STATUS_WITHOUT_TIMES.includes(value as AttendanceStatus)
      ) {
        newData.check_in_time = "";
        newData.check_out_time = "";
      }

      return newData;
    });

    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validate times before submission
  const validateTimes = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Check-out requires check-in
    if (formData.check_out_time && !formData.check_in_time) {
      newErrors.check_in_time =
        "Check-in time is required when check-out time is provided";
    }

    // Check-out must be after check-in
    if (formData.check_in_time && formData.check_out_time) {
      if (formData.check_out_time <= formData.check_in_time) {
        newErrors.check_out_time = "Check-out time must be after check-in time";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Client-side validation
    if (!validateTimes()) {
      return;
    }

    try {
      await markAttendance.mutateAsync({
        employee_id: parseInt(formData.employee, 10),
        date: formData.date,
        status: formData.status,
        check_in_time: formData.check_in_time || undefined,
        check_out_time: formData.check_out_time || undefined,
        notes: formData.notes || undefined,
      });

      onSuccess?.();
    } catch (error) {
      const fieldErrors = getFieldErrors(error);
      const newErrors: Record<string, string> = {};
      Object.entries(fieldErrors).forEach(([key, messages]) => {
        newErrors[key] = messages[0];
      });
      if (Object.keys(newErrors).length === 0) {
        newErrors.general = getErrorMessage(error);
      }
      setErrors(newErrors);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors.general && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
          {errors.general}
        </div>
      )}

      <Select
        label="Employee"
        name="employee"
        value={formData.employee}
        onChange={handleChange}
        options={employeeOptions}
        placeholder="Select employee"
        error={errors.employee}
        required
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          error={errors.date}
          required
        />
        <Select
          label="Status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          options={statusOptions}
          error={errors.status}
          required
        />
      </div>

      {/* Check-in/Check-out times - disabled for absent/leave */}
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Check-in Time"
          name="check_in_time"
          type="time"
          value={formData.check_in_time}
          onChange={handleChange}
          error={errors.check_in_time}
          disabled={isTimeDisabled}
          helperText={
            isTimeDisabled ? "Not applicable for this status" : undefined
          }
        />
        <Input
          label="Check-out Time"
          name="check_out_time"
          type="time"
          value={formData.check_out_time}
          onChange={handleChange}
          error={errors.check_out_time}
          disabled={isTimeDisabled}
          helperText={
            isTimeDisabled ? "Not applicable for this status" : undefined
          }
        />
      </div>

      <Input
        label="Notes (optional)"
        name="notes"
        value={formData.notes}
        onChange={handleChange}
        placeholder="Any additional notes..."
        error={errors.notes}
      />

      <div className="flex justify-end gap-3 pt-4">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" isLoading={markAttendance.isPending}>
          Mark Attendance
        </Button>
      </div>
    </form>
  );
}
