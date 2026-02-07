# System Design Document

**Product:** HRMS Lite  
**Author:** Dhananjay Pundir  
**Type:** Full-Stack Coding Assignment

---

## 1. Overview

HRMS Lite is a lightweight internal tool that enables an admin to:

- Manage employee records
- Track daily attendance

The system is designed to be simple, reliable, and fast while remaining production-realistic.

This document describes the high-level architecture, components, and data flow of the system.

---

## 2. High-Level Architecture

The application follows a classic 3-tier architecture:

Client (Frontend) → API Server (Backend) → Database

- The frontend communicates with the backend via REST APIs.
- The backend handles validation, business rules, and persistence.
- The database stores employees and attendance records.

---

## 3. Components

### Frontend

Responsible for:

- Rendering UI
- Managing form inputs
- Showing loading / error / empty states
- Calling APIs
- Updating views based on responses

Key modules:

- Employee Management
- Attendance Management

---

### Backend

Responsible for:

- Exposing REST endpoints
- Validating input
- Preventing duplicates
- Handling errors
- Communicating with database
- Returning standardized responses

---

### Database

Responsible for:

- Persisting employees
- Persisting attendance
- Maintaining relationships

---

## 4. Data Flow

### Add Employee

1. User submits form in UI
2. Frontend sends POST request
3. Backend validates:
   - Required fields
   - Email format
   - Unique ID
4. Data stored
5. Success response returned
6. UI refreshes list

---

### Mark Attendance

1. User selects employee & date
2. POST request sent
3. Backend verifies employee
4. Prevents duplicate entries
5. Stores record
6. Response returned

---

### View Data

1. Frontend requests list
2. Backend fetches from DB
3. Returns formatted response
4. UI renders

---

## 5. Database Design (Conceptual)

### Employee

- id (primary key)
- employeeId (unique)
- fullName
- email
- department
- createdAt

### Attendance

- id (primary key)
- employeeId (reference)
- date
- status (Present / Absent)
- createdAt

Relationship:
One employee → many attendance records.

---

## 6. API Design Principles

- RESTful routes
- Proper HTTP methods
- Clear status codes
- Meaningful error messages
- Consistent response structure

Example:

- 200 → success
- 400 → validation issue
- 404 → not found
- 409 → duplicate
- 500 → server error

---

## 7. Error Handling Strategy

System should gracefully handle:

- Invalid input
- Duplicate employees
- Missing records
- Network issues

Errors must:

- Be human readable
- Help the admin correct the issue
- Never crash the UI

---

## 8. Scalability Considerations

Even though small in scope, the design supports growth:

- Database indexed on employeeId
- Stateless APIs
- Easily extensible to add:
  - authentication
  - roles
  - reporting

---

## 9. Security Considerations

For assignment simplicity:

- No authentication

However, the system still:

- Validates inputs
- Prevents malformed data
- Avoids exposing internal errors

---

## 10. Deployment Architecture

Frontend → hosted on static hosting  
Backend → hosted on cloud service  
Database → managed instance

All services communicate via HTTPS.

---

## 11. Trade-offs & Decisions

### Why simple architecture?

Time constraint (6–8 hours) prioritizes:

- Stability
- Clarity
- Completion

over complex enterprise patterns.

### Why no auth?

Explicitly out of scope per assignment.

---

## 12. Future Extensibility

The system can evolve to support:

- Login & roles
- Leave management
- Payroll
- Analytics
- Bulk operations

without major restructuring.

---

## 13. Reliability Principles

- Fail fast on invalid input
- Prevent duplicates at validation
- Clear UI feedback
- Keep flows predictable

---
