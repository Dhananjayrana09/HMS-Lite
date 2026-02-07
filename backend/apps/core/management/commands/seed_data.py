"""
Management command to seed initial data for development.
"""

from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from apps.employees.models import Department, Employee
from datetime import date

User = get_user_model()


class Command(BaseCommand):
    help = 'Seeds the database with initial data for development'

    def handle(self, *args, **options):
        self.stdout.write('Seeding database...')
        
        # Create admin user if not exists
        if not User.objects.filter(email='admin@hrms.com').exists():
            User.objects.create_superuser(
                username='admin@hrms.com',
                email='admin@hrms.com',
                password='admin123',
                first_name='Admin',
                last_name='User'
            )
            self.stdout.write(self.style.SUCCESS('Created admin user: admin@hrms.com / admin123'))
        
        # Create departments
        departments_data = [
            {'name': 'Engineering', 'description': 'Software development and engineering'},
            {'name': 'Human Resources', 'description': 'HR and people operations'},
            {'name': 'Marketing', 'description': 'Marketing and communications'},
            {'name': 'Sales', 'description': 'Sales and business development'},
            {'name': 'Finance', 'description': 'Finance and accounting'},
        ]
        
        for dept_data in departments_data:
            dept, created = Department.objects.get_or_create(
                name=dept_data['name'],
                defaults={'description': dept_data['description']}
            )
            if created:
                self.stdout.write(f'Created department: {dept.name}')
        
        # Create sample employees
        employees_data = [
            {'employee_id': 'EMP001', 'full_name': 'John Smith', 'email': 'john.smith@company.com', 'department': 'Engineering'},
            {'employee_id': 'EMP002', 'full_name': 'Sarah Johnson', 'email': 'sarah.johnson@company.com', 'department': 'Engineering'},
            {'employee_id': 'EMP003', 'full_name': 'Michael Brown', 'email': 'michael.brown@company.com', 'department': 'Marketing'},
            {'employee_id': 'EMP004', 'full_name': 'Emily Davis', 'email': 'emily.davis@company.com', 'department': 'Human Resources'},
            {'employee_id': 'EMP005', 'full_name': 'David Wilson', 'email': 'david.wilson@company.com', 'department': 'Sales'},
            {'employee_id': 'EMP006', 'full_name': 'Jessica Taylor', 'email': 'jessica.taylor@company.com', 'department': 'Finance'},
            {'employee_id': 'EMP007', 'full_name': 'Chris Martinez', 'email': 'chris.martinez@company.com', 'department': 'Engineering'},
            {'employee_id': 'EMP008', 'full_name': 'Amanda Garcia', 'email': 'amanda.garcia@company.com', 'department': 'Marketing'},
        ]
        
        for emp_data in employees_data:
            dept = Department.objects.get(name=emp_data['department'])
            emp, created = Employee.objects.get_or_create(
                employee_id=emp_data['employee_id'],
                defaults={
                    'full_name': emp_data['full_name'],
                    'email': emp_data['email'],
                    'department': dept,
                    'hire_date': date(2024, 1, 15),
                }
            )
            if created:
                self.stdout.write(f'Created employee: {emp.full_name}')
        
        self.stdout.write(self.style.SUCCESS('Database seeding complete!'))
