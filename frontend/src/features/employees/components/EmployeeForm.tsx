/**
 * Employee form component for creating/editing employees.
 */

import { useState } from "react";
import { Button, Input, Select } from "@/components/ui";
import { useDepartments, useCreateEmployee } from "../hooks";
import { getErrorMessage, getFieldErrors } from "@/services/api";

interface EmployeeFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function EmployeeForm({ onSuccess, onCancel }: EmployeeFormProps) {
  const { data: departments } = useDepartments();
  const createEmployee = useCreateEmployee();

  const [formData, setFormData] = useState({
    employee_id: "",
    full_name: "",
    email: "",
    department_id: "",
    phone: "",
    hire_date: new Date().toISOString().split("T")[0],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const departmentOptions =
    departments?.map((dept) => ({
      value: dept.id,
      label: dept.name,
    })) || [];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      await createEmployee.mutateAsync({
        ...formData,
        department_id: parseInt(formData.department_id, 10),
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

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Employee ID"
          name="employee_id"
          value={formData.employee_id}
          onChange={handleChange}
          placeholder="EMP001"
          error={errors.employee_id}
          required
        />
        <Input
          label="Full Name"
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
          placeholder="John Smith"
          error={errors.full_name}
          required
        />
      </div>

      <Input
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="john.smith@company.com"
        error={errors.email}
        required
      />

      <div className="grid grid-cols-2 gap-4">
        <Select
          label="Department"
          name="department_id"
          value={formData.department_id}
          onChange={handleChange}
          options={departmentOptions}
          placeholder="Select department"
          error={errors.department_id}
          required
        />
        <Input
          label="Hire Date"
          name="hire_date"
          type="date"
          value={formData.hire_date}
          onChange={handleChange}
          error={errors.hire_date}
          required
        />
      </div>

      <Input
        label="Phone"
        name="phone"
        type="tel"
        value={formData.phone}
        onChange={handleChange}
        placeholder="+1 (555) 000-0000"
        error={errors.phone}
      />

      <div className="flex justify-end gap-3 pt-4">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" isLoading={createEmployee.isPending}>
          Add Employee
        </Button>
      </div>
    </form>
  );
}
