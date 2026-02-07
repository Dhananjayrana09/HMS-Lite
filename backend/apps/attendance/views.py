"""
Attendance views - API endpoints for attendance management and dashboard.
"""

from datetime import datetime
from rest_framework import viewsets, status, filters
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend

from apps.core.pagination import StandardResultsSetPagination
from .models import Attendance
from .serializers import (
    AttendanceSerializer,
    AttendanceCreateSerializer,
    BulkAttendanceSerializer,
    AttendanceSummarySerializer,
    DashboardStatsSerializer,
)
from .services import AttendanceService, DashboardService


class AttendanceViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Attendance CRUD operations.
    
    list: GET /api/attendance/
    create: POST /api/attendance/
    retrieve: GET /api/attendance/{id}/
    update: PUT /api/attendance/{id}/
    destroy: DELETE /api/attendance/{id}/
    """
    queryset = Attendance.objects.select_related('employee', 'employee__department').all()
    permission_classes = [IsAuthenticated]
    pagination_class = StandardResultsSetPagination
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['employee', 'status', 'date']
    ordering_fields = ['date', 'employee__full_name', 'created_at']
    ordering = ['-date', 'employee__full_name']

    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return AttendanceCreateSerializer
        return AttendanceSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        
        # Filter by date range
        start_date = self.request.query_params.get('start_date')
        end_date = self.request.query_params.get('end_date')
        department = self.request.query_params.get('department')
        
        if start_date:
            queryset = queryset.filter(date__gte=start_date)
        if end_date:
            queryset = queryset.filter(date__lte=end_date)
        if department:
            queryset = queryset.filter(employee__department_id=department)
        
        return queryset

    @action(detail=False, methods=['post'])
    def bulk_mark(self, request):
        """
        Mark attendance for multiple employees.
        
        POST /api/attendance/bulk_mark/
        Body: {"date": "2024-01-15", "attendance": [{"employee_id": 1, "status": "present"}, ...]}
        """
        serializer = BulkAttendanceSerializer(data=request.data)
        if serializer.is_valid():
            results = AttendanceService.bulk_mark_attendance(
                attendance_date=serializer.validated_data['date'],
                records=serializer.validated_data['attendance']
            )
            return Response(
                {'message': f'Marked attendance for {len(results)} employees.'},
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['get'])
    def summary(self, request):
        """
        Get attendance summary for employees.
        
        GET /api/attendance/summary/?start_date=2024-01-01&end_date=2024-01-31
        """
        start_date = request.query_params.get('start_date')
        end_date = request.query_params.get('end_date')
        employee_id = request.query_params.get('employee')
        department_id = request.query_params.get('department')
        
        # Parse dates
        start_date = datetime.strptime(start_date, '%Y-%m-%d').date() if start_date else None
        end_date = datetime.strptime(end_date, '%Y-%m-%d').date() if end_date else None
        
        if employee_id:
            # Single employee summary
            summary = AttendanceService.get_employee_summary(
                employee_id=int(employee_id),
                start_date=start_date,
                end_date=end_date
            )
            return Response(summary)
        else:
            # All employees summary
            summaries = AttendanceService.get_all_employees_summary(
                start_date=start_date,
                end_date=end_date,
                department_id=int(department_id) if department_id else None
            )
            return Response(summaries)

    @action(detail=False, methods=['get'])
    def today(self, request):
        """
        Get today's attendance records.
        
        GET /api/attendance/today/
        """
        from django.utils import timezone
        today = timezone.now().date()
        queryset = self.get_queryset().filter(date=today)
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard_stats(request):
    """
    Get dashboard statistics.
    
    GET /api/attendance/dashboard/
    """
    stats = DashboardService.get_dashboard_stats()
    return Response(stats)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def weekly_stats(request):
    """
    Get weekly attendance statistics.
    
    GET /api/attendance/weekly/
    """
    stats = DashboardService.get_weekly_stats()
    return Response(stats)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def department_stats(request):
    """
    Get department-wise statistics.
    
    GET /api/attendance/departments/
    """
    stats = DashboardService.get_department_stats()
    return Response(stats)
