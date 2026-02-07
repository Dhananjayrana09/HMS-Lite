"""
Attendance serializers for CRUD and reporting.
"""

from rest_framework import serializers
from django.utils import timezone

from apps.employees.models import Employee
from apps.employees.serializers import EmployeeListSerializer
from .models import Attendance


class AttendanceSerializer(serializers.ModelSerializer):
    """Serializer for listing attendance records."""
    employee_name = serializers.CharField(source='employee.full_name', read_only=True)
    employee_id_display = serializers.CharField(source='employee.employee_id', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)

    class Meta:
        model = Attendance
        fields = [
            'id', 'employee', 'employee_name', 'employee_id_display',
            'date', 'status', 'status_display', 
            'check_in_time', 'check_out_time', 'notes', 
            'created_at'
        ]


class AttendanceCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating/updating attendance."""
    employee_id = serializers.PrimaryKeyRelatedField(
        queryset=Employee.objects.filter(is_active=True),
        source='employee'
    )

    class Meta:
        model = Attendance
        fields = [
            'employee_id', 'date', 'status', 
            'check_in_time', 'check_out_time', 'notes'
        ]

    def validate_date(self, value):
        if value > timezone.now().date():
            raise serializers.ValidationError('Cannot mark attendance for a future date.')
        return value

    def validate(self, attrs):
        employee = attrs.get('employee')
        date = attrs.get('date')
        check_in_time = attrs.get('check_in_time')
        check_out_time = attrs.get('check_out_time')
        status = attrs.get('status')
        
        # Check for existing record (for create only)
        if not self.instance:
            if Attendance.objects.filter(employee=employee, date=date).exists():
                raise serializers.ValidationError({
                    'non_field_errors': ['Attendance already marked for this employee on this date.']
                })
        
        # Validate check_out_time is after check_in_time
        if check_in_time and check_out_time:
            if check_out_time <= check_in_time:
                raise serializers.ValidationError({
                    'check_out_time': ['Check-out time must be after check-in time.']
                })
        
        # If check_out provided without check_in, raise error
        if check_out_time and not check_in_time:
            raise serializers.ValidationError({
                'check_in_time': ['Check-in time is required when check-out time is provided.']
            })
        
        # For absent/leave status, times should not be provided
        if status in ['absent', 'leave']:
            if check_in_time or check_out_time:
                raise serializers.ValidationError({
                    'non_field_errors': ['Check-in/check-out times should not be provided for absent or leave status.']
                })
        
        return attrs


class BulkAttendanceSerializer(serializers.Serializer):
    """Serializer for bulk attendance marking."""
    date = serializers.DateField()
    attendance = serializers.ListField(
        child=serializers.DictField(
            child=serializers.CharField()
        )
    )

    def validate_attendance(self, value):
        for item in value:
            if 'employee_id' not in item:
                raise serializers.ValidationError('Each attendance item must have employee_id.')
            if 'status' not in item:
                raise serializers.ValidationError('Each attendance item must have status.')
            if item['status'] not in dict(Attendance.Status.choices):
                raise serializers.ValidationError(f"Invalid status: {item['status']}")
        return value


class AttendanceSummarySerializer(serializers.Serializer):
    """Serializer for attendance summary response."""
    employee_id = serializers.IntegerField()
    employee_name = serializers.CharField()
    present_days = serializers.IntegerField()
    absent_days = serializers.IntegerField()
    half_days = serializers.IntegerField()
    leave_days = serializers.IntegerField()
    late_days = serializers.IntegerField()
    total_days = serializers.IntegerField()
    attendance_percentage = serializers.FloatField()


class DashboardStatsSerializer(serializers.Serializer):
    """Serializer for dashboard statistics."""
    total_employees = serializers.IntegerField()
    active_employees = serializers.IntegerField()
    today_present = serializers.IntegerField()
    today_absent = serializers.IntegerField()
    today_leave = serializers.IntegerField()
    attendance_rate = serializers.FloatField()
