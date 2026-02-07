"""
Django admin configuration for employees app.
"""

from django.contrib import admin
from .models import Department, Employee


@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ['name', 'is_active', 'created_at']
    list_filter = ['is_active']
    search_fields = ['name']
    ordering = ['name']


@admin.register(Employee)
class EmployeeAdmin(admin.ModelAdmin):
    list_display = ['employee_id', 'full_name', 'email', 'department', 'is_active', 'hire_date']
    list_filter = ['department', 'is_active', 'hire_date']
    search_fields = ['employee_id', 'full_name', 'email']
    ordering = ['-created_at']
    raw_id_fields = ['user']
