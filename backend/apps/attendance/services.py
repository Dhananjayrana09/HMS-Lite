"""
Attendance services - business logic layer.
"""

from datetime import date, timedelta
from typing import Optional, List, Dict, Any

from django.db.models import Count, Q, QuerySet
from django.utils import timezone

from apps.employees.models import Employee, Department
from apps.core.exceptions import DuplicateResourceException, ResourceNotFoundException
from .models import Attendance


class AttendanceService:
    """Service class for attendance-related business logic."""

    @staticmethod
    def get_attendance_records(
        employee_id: Optional[int] = None,
        department_id: Optional[int] = None,
        start_date: Optional[date] = None,
        end_date: Optional[date] = None,
        status: Optional[str] = None
    ) -> QuerySet:
        """
        Get attendance records with optional filtering.
        """
        qs = Attendance.objects.select_related('employee', 'employee__department')
        
        if employee_id:
            qs = qs.filter(employee_id=employee_id)
        
        if department_id:
            qs = qs.filter(employee__department_id=department_id)
        
        if start_date:
            qs = qs.filter(date__gte=start_date)
        
        if end_date:
            qs = qs.filter(date__lte=end_date)
        
        if status:
            qs = qs.filter(status=status)
        
        return qs

    @staticmethod
    def mark_attendance(
        employee_id: int,
        attendance_date: date,
        status: str,
        check_in_time=None,
        check_out_time=None,
        notes: str = ''
    ) -> Attendance:
        """
        Mark attendance for an employee on a specific date.
        Updates existing record if one exists.
        """
        try:
            employee = Employee.objects.get(pk=employee_id, is_active=True)
        except Employee.DoesNotExist:
            raise ResourceNotFoundException(f'Active employee with ID {employee_id} not found.')
        
        attendance, created = Attendance.objects.update_or_create(
            employee=employee,
            date=attendance_date,
            defaults={
                'status': status,
                'check_in_time': check_in_time,
                'check_out_time': check_out_time,
                'notes': notes,
            }
        )
        
        return attendance

    @staticmethod
    def bulk_mark_attendance(attendance_date: date, records: List[Dict]) -> List[Attendance]:
        """
        Mark attendance for multiple employees at once.
        """
        results = []
        for record in records:
            try:
                attendance = AttendanceService.mark_attendance(
                    employee_id=int(record['employee_id']),
                    attendance_date=attendance_date,
                    status=record['status'],
                    notes=record.get('notes', '')
                )
                results.append(attendance)
            except Exception:
                # Skip invalid records but continue processing
                continue
        
        return results

    @staticmethod
    def get_employee_summary(
        employee_id: int,
        start_date: Optional[date] = None,
        end_date: Optional[date] = None
    ) -> Dict[str, Any]:
        """
        Get attendance summary for a specific employee.
        """
        if not start_date:
            start_date = timezone.now().date().replace(day=1)
        if not end_date:
            end_date = timezone.now().date()
        
        try:
            employee = Employee.objects.get(pk=employee_id)
        except Employee.DoesNotExist:
            raise ResourceNotFoundException(f'Employee with ID {employee_id} not found.')
        
        records = Attendance.objects.filter(
            employee_id=employee_id,
            date__gte=start_date,
            date__lte=end_date
        )
        
        summary = records.aggregate(
            present_days=Count('id', filter=Q(status=Attendance.Status.PRESENT)),
            absent_days=Count('id', filter=Q(status=Attendance.Status.ABSENT)),
            half_days=Count('id', filter=Q(status=Attendance.Status.HALF_DAY)),
            leave_days=Count('id', filter=Q(status=Attendance.Status.LEAVE)),
            late_days=Count('id', filter=Q(status=Attendance.Status.LATE)),
        )
        
        total_days = sum(summary.values())
        working_days = (end_date - start_date).days + 1
        
        return {
            'employee_id': employee_id,
            'employee_name': employee.full_name,
            **summary,
            'total_days': total_days,
            'attendance_percentage': round(
                (summary['present_days'] + summary['late_days'] + (summary['half_days'] * 0.5)) / working_days * 100, 2
            ) if working_days > 0 else 0
        }

    @staticmethod
    def get_all_employees_summary(
        start_date: Optional[date] = None,
        end_date: Optional[date] = None,
        department_id: Optional[int] = None
    ) -> List[Dict[str, Any]]:
        """
        Get attendance summary for all employees.
        """
        if not start_date:
            start_date = timezone.now().date().replace(day=1)
        if not end_date:
            end_date = timezone.now().date()
        
        employees = Employee.objects.filter(is_active=True)
        if department_id:
            employees = employees.filter(department_id=department_id)
        
        summaries = []
        for employee in employees:
            summary = AttendanceService.get_employee_summary(
                employee_id=employee.id,
                start_date=start_date,
                end_date=end_date
            )
            summaries.append(summary)
        
        return summaries


class DashboardService:
    """Service class for dashboard statistics."""

    @staticmethod
    def get_dashboard_stats() -> Dict[str, Any]:
        """
        Get overall dashboard statistics.
        """
        today = timezone.now().date()
        
        total_employees = Employee.objects.count()
        active_employees = Employee.objects.filter(is_active=True).count()
        
        today_attendance = Attendance.objects.filter(date=today)
        today_present = today_attendance.filter(
            status__in=[Attendance.Status.PRESENT, Attendance.Status.LATE]
        ).count()
        today_absent = today_attendance.filter(status=Attendance.Status.ABSENT).count()
        today_leave = today_attendance.filter(status=Attendance.Status.LEAVE).count()
        
        attendance_rate = 0
        if active_employees > 0:
            attendance_rate = round((today_present / active_employees) * 100, 2)
        
        return {
            'total_employees': total_employees,
            'active_employees': active_employees,
            'today_present': today_present,
            'today_absent': today_absent,
            'today_leave': today_leave,
            'attendance_rate': attendance_rate,
            'date': today.isoformat()
        }

    @staticmethod
    def get_weekly_stats() -> List[Dict[str, Any]]:
        """
        Get attendance stats for the past 7 days.
        """
        today = timezone.now().date()
        stats = []
        
        for i in range(7):
            day = today - timedelta(days=i)
            day_records = Attendance.objects.filter(date=day)
            
            stats.append({
                'date': day.isoformat(),
                'day_name': day.strftime('%A'),
                'present': day_records.filter(
                    status__in=[Attendance.Status.PRESENT, Attendance.Status.LATE]
                ).count(),
                'absent': day_records.filter(status=Attendance.Status.ABSENT).count(),
                'leave': day_records.filter(status=Attendance.Status.LEAVE).count(),
            })
        
        return stats[::-1]  # Reverse to get oldest first

    @staticmethod
    def get_department_stats() -> List[Dict[str, Any]]:
        """
        Get today's attendance breakdown by department.
        Returns department name, total employees, and present count for today.
        """
        today = timezone.now().date()
        
        departments = Department.objects.filter(is_active=True)
        stats = []
        
        for dept in departments:
            # Get total active employees in this department
            total_employees = Employee.objects.filter(
                department=dept, 
                is_active=True
            ).count()
            
            # Get today's present count (including late as present)
            present_today = Attendance.objects.filter(
                employee__department=dept,
                employee__is_active=True,
                date=today,
                status__in=[Attendance.Status.PRESENT, Attendance.Status.LATE]
            ).count()
            
            stats.append({
                'department': dept.name,
                'total': total_employees,
                'present': present_today,
            })
        
        # Sort by total employees descending
        stats.sort(key=lambda x: x['total'], reverse=True)
        
        return stats
