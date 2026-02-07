"""
Django admin configuration for attendance app.
"""

from django.contrib import admin
from .models import Attendance


@admin.register(Attendance)
class AttendanceAdmin(admin.ModelAdmin):
    list_display = ['employee', 'date', 'status', 'check_in_time', 'check_out_time', 'created_at']
    list_filter = ['status', 'date', 'employee__department']
    search_fields = ['employee__full_name', 'employee__employee_id']
    date_hierarchy = 'date'
    ordering = ['-date', 'employee__full_name']
    raw_id_fields = ['employee']
