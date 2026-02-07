"""
Attendance URL configuration.
"""

from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    AttendanceViewSet,
    dashboard_stats,
    weekly_stats,
    department_stats,
)

router = DefaultRouter()
router.register(r'', AttendanceViewSet, basename='attendance')

urlpatterns = [
    path('dashboard/', dashboard_stats, name='dashboard-stats'),
    path('weekly/', weekly_stats, name='weekly-stats'),
    path('departments/', department_stats, name='department-stats'),
    path('', include(router.urls)),
]
