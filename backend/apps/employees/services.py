"""
Employee services - business logic layer.
"""

from typing import Optional
from django.db.models import QuerySet

from apps.core.exceptions import DuplicateResourceException, ResourceNotFoundException
from .models import Department, Employee


class DepartmentService:
    """Service class for department-related business logic."""

    @staticmethod
    def get_all_departments(include_inactive: bool = False) -> QuerySet:
        """Get all departments."""
        qs = Department.objects.all()
        if not include_inactive:
            qs = qs.filter(is_active=True)
        return qs

    @staticmethod
    def get_department_by_id(department_id: int) -> Department:
        """Get department by ID."""
        try:
            return Department.objects.get(pk=department_id)
        except Department.DoesNotExist:
            raise ResourceNotFoundException(f'Department with ID {department_id} not found.')

    @staticmethod
    def create_department(name: str, description: str = '') -> Department:
        """Create a new department."""
        if Department.objects.filter(name__iexact=name).exists():
            raise DuplicateResourceException(f'Department with name "{name}" already exists.')
        
        return Department.objects.create(name=name, description=description)


class EmployeeService:
    """Service class for employee-related business logic."""

    @staticmethod
    def get_all_employees(
        department_id: Optional[int] = None,
        is_active: Optional[bool] = None,
        search: Optional[str] = None
    ) -> QuerySet:
        """
        Get employees with optional filtering.
        
        Args:
            department_id: Filter by department
            is_active: Filter by active status
            search: Search by name or employee_id
        """
        qs = Employee.objects.select_related('department')
        
        if department_id:
            qs = qs.filter(department_id=department_id)
        
        if is_active is not None:
            qs = qs.filter(is_active=is_active)
        
        if search:
            qs = qs.filter(
                models.Q(full_name__icontains=search) |
                models.Q(employee_id__icontains=search) |
                models.Q(email__icontains=search)
            )
        
        return qs

    @staticmethod
    def get_employee_by_id(employee_id: int) -> Employee:
        """Get employee by database ID."""
        try:
            return Employee.objects.select_related('department').get(pk=employee_id)
        except Employee.DoesNotExist:
            raise ResourceNotFoundException(f'Employee with ID {employee_id} not found.')

    @staticmethod
    def get_employee_by_employee_id(employee_id: str) -> Employee:
        """Get employee by employee_id field (e.g., EMP001)."""
        try:
            return Employee.objects.select_related('department').get(employee_id=employee_id.upper())
        except Employee.DoesNotExist:
            raise ResourceNotFoundException(f'Employee with ID {employee_id} not found.')

    @staticmethod
    def create_employee(data: dict) -> Employee:
        """
        Create a new employee.
        
        Args:
            data: Dictionary containing employee data
        
        Returns:
            Created Employee instance
        
        Raises:
            DuplicateResourceException: If employee_id or email already exists
        """
        employee_id = data.get('employee_id', '').upper()
        email = data.get('email', '').lower()
        
        if Employee.objects.filter(employee_id__iexact=employee_id).exists():
            raise DuplicateResourceException(f'Employee with ID {employee_id} already exists.')
        
        if Employee.objects.filter(email__iexact=email).exists():
            raise DuplicateResourceException(f'Employee with email {email} already exists.')
        
        return Employee.objects.create(**data)

    @staticmethod
    def update_employee(employee_id: int, data: dict) -> Employee:
        """Update an existing employee."""
        employee = EmployeeService.get_employee_by_id(employee_id)
        
        for key, value in data.items():
            setattr(employee, key, value)
        
        employee.save()
        return employee

    @staticmethod
    def delete_employee(employee_id: int, hard_delete: bool = False) -> bool:
        """
        Delete an employee.
        
        Args:
            employee_id: Database ID of the employee
            hard_delete: If True, permanently delete. Otherwise soft delete.
        
        Returns:
            True if successful
        """
        employee = EmployeeService.get_employee_by_id(employee_id)
        
        if hard_delete:
            employee.delete()
        else:
            employee.is_active = False
            employee.save()
        
        return True

    @staticmethod
    def get_employee_count(department_id: Optional[int] = None, is_active: bool = True) -> int:
        """Get count of employees."""
        qs = Employee.objects.filter(is_active=is_active)
        if department_id:
            qs = qs.filter(department_id=department_id)
        return qs.count()
