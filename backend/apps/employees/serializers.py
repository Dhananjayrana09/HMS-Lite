"""
Employee serializers for CRUD operations.
"""

import re
from datetime import date
from rest_framework import serializers
from .models import Department, Employee


class DepartmentSerializer(serializers.ModelSerializer):
    """Serializer for Department model."""
    # Use annotated count to avoid N+1 query
    employee_count = serializers.IntegerField(read_only=True, default=0)

    class Meta:
        model = Department
        fields = ['id', 'name', 'description', 'is_active', 'employee_count', 'created_at']
        read_only_fields = ['id', 'created_at']


class DepartmentCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating departments."""

    class Meta:
        model = Department
        fields = ['name', 'description']

    def validate_name(self, value):
        if Department.objects.filter(name__iexact=value).exists():
            raise serializers.ValidationError('A department with this name already exists.')
        return value


class EmployeeListSerializer(serializers.ModelSerializer):
    """Serializer for listing employees (lightweight)."""
    department_name = serializers.CharField(source='department.name', read_only=True)

    class Meta:
        model = Employee
        fields = [
            'id', 'employee_id', 'full_name', 'email', 
            'department', 'department_name', 'hire_date', 'is_active'
        ]


class EmployeeDetailSerializer(serializers.ModelSerializer):
    """Serializer for employee details (full)."""
    department = DepartmentSerializer(read_only=True)
    department_id = serializers.PrimaryKeyRelatedField(
        queryset=Department.objects.all(),
        source='department',
        write_only=True
    )

    class Meta:
        model = Employee
        fields = [
            'id', 'employee_id', 'full_name', 'email', 
            'department', 'department_id', 'phone', 
            'hire_date', 'is_active', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class EmployeeCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating employees with validation."""
    department_id = serializers.PrimaryKeyRelatedField(
        queryset=Department.objects.all(),
        source='department'
    )

    class Meta:
        model = Employee
        fields = [
            'employee_id', 'full_name', 'email', 
            'department_id', 'phone', 'hire_date'
        ]

    def validate_employee_id(self, value):
        # Validate format: EMP followed by 3+ digits
        if not re.match(r'^EMP\d{3,}$', value.upper()):
            raise serializers.ValidationError(
                'Employee ID must be in format EMP followed by numbers (e.g., EMP001, EMP123).'
            )
        if Employee.objects.filter(employee_id__iexact=value).exists():
            raise serializers.ValidationError('An employee with this ID already exists.')
        return value.upper()

    def validate_hire_date(self, value):
        """Ensure hire date is not in the future."""
        if value > date.today():
            raise serializers.ValidationError('Hire date cannot be in the future.')
        if value.year < 1950:
            raise serializers.ValidationError('Hire date seems too far in the past.')
        return value

    def validate_email(self, value):
        if Employee.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError('An employee with this email already exists.')
        return value.lower()


class EmployeeUpdateSerializer(serializers.ModelSerializer):
    """Serializer for updating employees."""
    department_id = serializers.PrimaryKeyRelatedField(
        queryset=Department.objects.all(),
        source='department',
        required=False
    )

    class Meta:
        model = Employee
        fields = [
            'full_name', 'email', 'department_id', 
            'phone', 'hire_date', 'is_active'
        ]

    def validate_email(self, value):
        instance = self.instance
        if Employee.objects.filter(email__iexact=value).exclude(pk=instance.pk).exists():
            raise serializers.ValidationError('An employee with this email already exists.')
        return value.lower()
