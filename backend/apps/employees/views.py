"""
Employee views - API endpoints for employee management.
"""

from django.db import models
from rest_framework import viewsets, status, filters
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend

from apps.core.pagination import StandardResultsSetPagination
from .models import Department, Employee
from .serializers import (
    DepartmentSerializer,
    DepartmentCreateSerializer,
    EmployeeListSerializer,
    EmployeeDetailSerializer,
    EmployeeCreateSerializer,
    EmployeeUpdateSerializer,
)


class DepartmentViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Department CRUD operations.
    
    list: GET /api/employees/departments/
    create: POST /api/employees/departments/
    retrieve: GET /api/employees/departments/{id}/
    update: PUT /api/employees/departments/{id}/
    destroy: DELETE /api/employees/departments/{id}/
    """
    permission_classes = [IsAuthenticated]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name']
    ordering_fields = ['name', 'created_at']
    ordering = ['name']
    pagination_class = None  # Return all departments without pagination

    def get_queryset(self):
        """Annotate employee count to avoid N+1 queries."""
        return Department.objects.annotate(
            employee_count=models.Count(
                'employees',
                filter=models.Q(employees__is_active=True)
            )
        )

    def get_serializer_class(self):
        if self.action == 'create':
            return DepartmentCreateSerializer
        return DepartmentSerializer


class EmployeeViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Employee CRUD operations.
    
    list: GET /api/employees/
    create: POST /api/employees/
    retrieve: GET /api/employees/{id}/
    update: PUT /api/employees/{id}/
    partial_update: PATCH /api/employees/{id}/
    destroy: DELETE /api/employees/{id}/
    """
    queryset = Employee.objects.select_related('department').all()
    permission_classes = [IsAuthenticated]
    pagination_class = StandardResultsSetPagination
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['department', 'is_active']
    search_fields = ['full_name', 'employee_id', 'email']
    ordering_fields = ['full_name', 'employee_id', 'hire_date', 'created_at']
    ordering = ['-created_at']

    def get_serializer_class(self):
        if self.action == 'list':
            return EmployeeListSerializer
        if self.action == 'create':
            return EmployeeCreateSerializer
        if self.action in ['update', 'partial_update']:
            return EmployeeUpdateSerializer
        return EmployeeDetailSerializer

    def destroy(self, request, *args, **kwargs):
        """Soft delete by default. Add ?hard=true for permanent deletion."""
        instance = self.get_object()
        hard_delete = request.query_params.get('hard', 'false').lower() == 'true'
        
        if hard_delete:
            instance.delete()
        else:
            instance.is_active = False
            instance.save()
        
        return Response(status=status.HTTP_204_NO_CONTENT)

    @action(detail=False, methods=['get'])
    def stats(self, request):
        """
        Get employee statistics.
        
        GET /api/employees/stats/
        """
        total = Employee.objects.count()
        active = Employee.objects.filter(is_active=True).count()
        by_department = (
            Department.objects
            .filter(employees__is_active=True)
            .values('id', 'name')
            .annotate(count=models.Count('employees'))
            .order_by('-count')
        )
        
        return Response({
            'total': total,
            'active': active,
            'inactive': total - active,
            'by_department': list(by_department)
        })
