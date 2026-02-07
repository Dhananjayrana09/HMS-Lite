/**
 * Zod validation schemas for form validation.
 */

import { z } from "zod";

// ============================================================================
// EMPLOYEE SCHEMAS
// ============================================================================

export const employeeIdSchema = z
  .string()
  .min(1, "Employee ID is required")
  .regex(/^EMP\d{3,}$/i, "Employee ID must be in format EMP001, EMP002, etc.");

export const employeeFormSchema = z.object({
  employee_id: employeeIdSchema,
  full_name: z
    .string()
    .min(1, "Full name is required")
    .min(2, "Name must be at least 2 characters")
    .max(200, "Name must be less than 200 characters"),
  email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
  department_id: z
    .number()
    .positive("Please select a department")
    .or(z.undefined())
    .refine((val) => val !== undefined && val > 0, "Department is required"),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || /^[\d\s\-+()]+$/.test(val), "Please enter a valid phone number"),
  hire_date: z
    .string()
    .min(1, "Hire date is required")
    .refine((val) => {
      const date = new Date(val);
      const today = new Date();
      return date <= today;
    }, "Hire date cannot be in the future")
    .refine((val) => {
      const date = new Date(val);
      const minDate = new Date("1950-01-01");
      return date >= minDate;
    }, "Hire date seems too far in the past"),
});

export type EmployeeFormData = z.infer<typeof employeeFormSchema>;

// ============================================================================
// ATTENDANCE SCHEMAS
// ============================================================================

export const attendanceStatusSchema = z.enum(["present", "absent", "half_day", "leave", "late"]);

export const markAttendanceSchema = z.object({
  employee_id: z.number().positive("Please select an employee"),
  date: z
    .string()
    .min(1, "Date is required")
    .refine((val) => {
      const date = new Date(val);
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      return date <= today;
    }, "Cannot mark attendance for future dates"),
  status: attendanceStatusSchema,
  notes: z.string().optional(),
});

export type MarkAttendanceData = z.infer<typeof markAttendanceSchema>;

// ============================================================================
// SEARCH / FILTER SCHEMAS
// ============================================================================

export const dateRangeSchema = z
  .object({
    start_date: z.string().optional(),
    end_date: z.string().optional(),
  })
  .refine((data) => {
    if (data.start_date && data.end_date) {
      return new Date(data.start_date) <= new Date(data.end_date);
    }
    return true;
  }, "Start date must be before end date");

// ============================================================================
// VALIDATION HELPERS
// ============================================================================

/**
 * Validate data against a schema and return errors by field.
 */
export function validateForm<T>(
  schema: z.ZodSchema<T>,
  data: unknown,
): { success: true; data: T } | { success: false; errors: Record<string, string> } {
  const result = schema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data };
  }

  const errors: Record<string, string> = {};
  for (const error of result.error.issues) {
    const path = error.path.join(".");
    if (!errors[path]) {
      errors[path] = error.message;
    }
  }

  return { success: false, errors };
}
