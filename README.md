# HRMS Lite

A production-grade Human Resource Management System designed for small to medium organizations. Built with modern web technologies, featuring a sleek SaaS-inspired UI, JWT authentication, and seamless employee & attendance management.

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript)
![Django](https://img.shields.io/badge/Django-5.0-092E20?logo=django)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?logo=postgresql)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 Project Overview

HRMS Lite is a lightweight yet powerful human resource management solution that enables organizations to:

- **Manage Employees** – Add, edit, delete, and search employee records with department filtering
- **Track Attendance** – Daily attendance marking with status tracking (Present, Absent, Leave, Half Day)
- **View Analytics** – Real-time dashboard with attendance statistics and department breakdowns
- **Secure Access** – JWT-based authentication with token refresh mechanism

### Key Highlights

✅ Modern, responsive UI with glassmorphism effects  
✅ Debounced search for optimized performance  
✅ Pagination (10 items per page)  
✅ Form validation (Zod + Django serializers)  
✅ Rate limiting on authentication endpoints  
✅ Docker-ready for easy deployment

---

## 🛠 Tech Stack

### Frontend

| Technology          | Version | Purpose                 |
| ------------------- | ------- | ----------------------- |
| **React**           | 18.3    | UI framework            |
| **TypeScript**      | 5.6     | Type safety             |
| **Vite**            | 6.0     | Build tool & dev server |
| **TailwindCSS**     | 4.0     | Utility-first styling   |
| **React Query**     | 5.x     | Server state management |
| **React Router**    | 7.x     | Client-side routing     |
| **Zod**             | 3.x     | Schema validation       |
| **Lucide React**    | -       | Icon library            |
| **React Hot Toast** | -       | Toast notifications     |

### Backend

| Technology                | Version | Purpose                |
| ------------------------- | ------- | ---------------------- |
| **Python**                | 3.11+   | Programming language   |
| **Django**                | 5.0     | Web framework          |
| **Django REST Framework** | 3.15    | REST API toolkit       |
| **Simple JWT**            | 5.3     | JWT authentication     |
| **PostgreSQL**            | 15+     | Database               |
| **Gunicorn**              | 23.x    | Production WSGI server |
| **Django CORS Headers**   | 4.x     | CORS handling          |

### DevOps

| Technology            | Purpose            |
| --------------------- | ------------------ |
| **Docker**            | Containerization   |
| **ESLint + Prettier** | Code quality       |
| **pnpm/npm**          | Package management |

---

## 🏃‍♂️ Running Locally

### Prerequisites

- **Node.js** v18+ (with npm or pnpm)
- **Python** 3.11+
- **PostgreSQL** 15+ (or use SQLite for development)

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/HMS-Lite.git
cd HMS-Lite
```

---

### 2️⃣ Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create environment file
cp .env.example .env
# Edit .env and configure DATABASE_URL, SECRET_KEY, etc.

# Run database migrations
python manage.py migrate

# Create admin superuser
python manage.py createsuperuser

# Start development server
python manage.py runserver
```

Backend runs at: **http://localhost:8000**

---

### 3️⃣ Frontend Setup

```bash
# Navigate to frontend (from project root)
cd frontend

# Install dependencies
pnpm install  # or: npm install

# Create environment file
echo "VITE_API_URL=http://localhost:8000/api" > .env

# Start development server
pnpm dev  # or: npm run dev
```

Frontend runs at: **http://localhost:5173**

---

### 4️⃣ Access the Application

1. Open **http://localhost:5173** in your browser
2. Register a new account or login with your superuser credentials
3. Start managing employees and attendance!

---

## 🐳 Docker Deployment

### Backend

```bash
cd backend
docker build -t hrms-backend .
docker run -p 8000:8000 --env-file .env hrms-backend
```

### Environment Variables (Production)

| Variable               | Description                   |
| ---------------------- | ----------------------------- |
| `SECRET_KEY`           | Django secret key             |
| `DEBUG`                | Set to `False` in production  |
| `DATABASE_URL`         | PostgreSQL connection string  |
| `ALLOWED_HOSTS`        | Comma-separated allowed hosts |
| `CORS_ALLOWED_ORIGINS` | Frontend URLs for CORS        |

---

## 🧪 Testing & Quality

### Backend Tests

```bash
cd backend
python manage.py test
```

### Frontend Type Check

```bash
cd frontend
pnpm type-check  # or: npm run type-check
```

### Linting & Formatting

```bash
cd frontend
pnpm lint        # ESLint check
pnpm format      # Prettier format
```

---

## 📁 Project Structure

```
HMS-Lite/
├── backend/
│   ├── apps/
│   │   ├── core/           # Health check, utilities
│   │   ├── employees/      # Employee & department management
│   │   ├── attendance/     # Attendance tracking
│   │   └── users/          # Authentication & user management
│   ├── config/             # Django settings
│   ├── Dockerfile
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── features/       # Feature modules (employees, attendance)
│   │   ├── hooks/          # Custom React hooks
│   │   ├── layouts/        # Layout components
│   │   ├── pages/          # Page components
│   │   └── services/       # API client & utilities
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Built with ❤️ for learning and demonstration purposes.
