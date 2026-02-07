# HRMS Lite

A lightweight, production-grade Human Resource Management System built with React, TypeScript, and Django.

## 🚀 Features

- **Employee Management**
  - Add, edit, and delete employee records
  - Filter by department
  - Search functionality
  - Duplicate prevention (ID/Email)

- **Attendance Tracking**
  - Daily check-in/check-out system
  - Status tracking (Present, Absent, Leave, etc.)
  - **Double-marking protection**: Prevents duplicate entries for the same day
  - Historical view and filtering

- **Dashboard**
  - Real-time attendance statistics
  - Weekly trends
  - Department breakdown
  - Recent activity feed

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, React Query, React Router
- **Backend**: Python 3.11, Django 5.0, Django REST Framework
- **Database**: PostgreSQL
- **Authentication**: JWT (Access + Refresh tokens)
- **Deployment**: Docker support included

## 🏃‍♂️ Running Locally

### Prerequisites

- Node.js 18+
- Python 3.11+
- PostgreSQL

### 1. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Create .env file (copy from .env.example)
cp .env.example .env

# Run migrations
python manage.py migrate

# Create admin user
python manage.py createsuperuser

# Start server
python manage.py runserver
```

### 2. Frontend Setup

```bash
cd frontend
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:8000/api" > .env

# Start dev server
npm run dev
```

Visit `http://localhost:5173` to access the application.

## 🧪 Testing

### Backend

```bash
cd backend
python manage.py test
```

### Frontend

```bash
cd frontend
npm run test  # If tests configured
npm run type-check # Run TypeScript validation
```
