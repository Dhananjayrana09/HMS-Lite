# Product Requirements Document (PRD)

**Product:** HRMS Lite  
**Version:** 1.0  
**Owner:** Dhananjay Pundir  
**Type:** Full-Stack Coding Assignment

---

## 1. Problem Statement

Small organizations need a simple internal system to manage employee records and track daily attendance.

Most HR tools are complex, heavy, and include features like payroll, permissions, and workflows that are unnecessary for small teams.

The admin needs a **minimal, fast, and reliable** web application to:

- Add & manage employees
- Record attendance
- View historical information

with zero setup or training.

---

## 2. Goals & Objectives

### Goal 1 – Employee CRUD

Admin can create, view, and delete employees in **under 10 seconds per action**.

### Goal 2 – Attendance Tracking

Admin can mark attendance with **100% persistence accuracy**.

### Goal 3 – Usability

A first-time user can navigate and complete tasks **without instructions**.

### Goal 4 – Reliability

All invalid operations return proper errors and HTTP status codes.

### Goal 5 – Deployability

The app must run correctly using public frontend and backend URLs.

---

## 3. Success Metrics

- 95%+ employee creation success without retries
- Attendance marking takes < 3 seconds
- Zero duplicate employee IDs stored
- 100% API responses match expected schema
- Initial page load < 2 seconds

---

## 4. Target Personas

### Primary Persona – HR Admin Anita

- **Age:** 28–45
- **Role:** HR / Operations
- **Pain Points:** Manual spreadsheets, inconsistent records
- **Goals:** Fast entry, easy lookup
- **Technical Level:** Basic

---

### Secondary Persona – Founder Rahul

- **Age:** 25–40
- **Role:** Founder / Manager
- **Pain Points:** Lack of visibility
- **Goals:** Quickly verify employee attendance
- **Technical Level:** Moderate

---

## 5. Features & Requirements

---

## 🔴 P0 – Must Have (MVP)

---

### Feature 1 – Add Employee

**Description:**  
Admin can create a new employee record.

**User Story:**  
As an admin, I want to add an employee so that I can maintain staff data.

**Acceptance Criteria:**

- [ ] Employee ID must be unique
- [ ] Email must follow valid format
- [ ] All required fields are mandatory
- [ ] Success message appears
- [ ] Employee is visible in the list immediately

**Success Metric:**  
90%+ valid first-attempt submissions.

---

### Feature 2 – View Employee List

**Description:**  
Admin can see all employees.

**User Story:**  
As an admin, I want to view employees to manage them.

**Acceptance Criteria:**

- [ ] List shows ID, name, email, department
- [ ] Proper empty state when no data
- [ ] Loading state while fetching
- [ ] Data matches database
- [ ] Updates after add/delete

**Success Metric:**  
100% data accuracy.

---

### Feature 3 – Delete Employee

**Description:**  
Admin removes an employee.

**User Story:**  
As an admin, I want to delete employees who leave.

**Acceptance Criteria:**

- [ ] Record removed from database
- [ ] UI refreshes
- [ ] Error if employee not found
- [ ] Prevent repeated deletion
- [ ] Confirmation required

**Success Metric:**  
No stale records.

---

### Feature 4 – Mark Attendance

**Description:**  
Admin records present/absent for a given date.

**User Story:**  
As an admin, I want to mark attendance to keep daily logs.

**Acceptance Criteria:**

- [ ] Employee must exist
- [ ] Date is mandatory
- [ ] Status is mandatory
- [ ] Duplicate date entries prevented
- [ ] Success feedback displayed

**Success Metric:**  
100% correct mapping to employee.

---

### Feature 5 – View Employee Attendance

**Description:**  
Admin can see attendance history.

**User Story:**  
As an admin, I want attendance history for reporting.

**Acceptance Criteria:**

- [ ] Shows date + status
- [ ] Empty state if none
- [ ] Loading state
- [ ] Sorted chronologically
- [ ] Accurate information

**Success Metric:**  
Data reliability maintained.

---

---

## 🟡 P1 – Should Have

---

### Feature 6 – Clear Validation Errors

**User Story:**  
As an admin, I want helpful errors to fix issues quickly.

**Acceptance Criteria:**

- [ ] Required field warnings
- [ ] Email format validation
- [ ] Duplicate ID error
- [ ] Server error messaging

---

### Feature 7 – Professional UI States

**Acceptance Criteria:**

- [ ] Visible loaders
- [ ] Friendly empty states
- [ ] Retry on failure
- [ ] Buttons disabled during submission

---

---

## 🟢 P2 – Nice to Have (Bonus)

---

- Filter attendance by date
- Total present day counter
- Simple dashboard summary

---

## 6. Explicitly Out of Scope

The following must NOT be built:

- Authentication / login
- Roles & permissions
- Payroll
- Leave management
- Editing employees
- Bulk import/export
- Notifications
- Multi-admin system
- Analytics
- Mobile app

---

## 7. User Scenarios

---

### Scenario 1 – Add Employee

**Context:** A new employee joins.

**Steps:**

1. Admin opens add employee form
2. Fills details
3. Clicks save
4. System validates
5. Record appears in list

**Expected Outcome:** Employee stored and visible.

**Edge Cases:**

- Duplicate ID
- Invalid email
- Server unavailable

---

### Scenario 2 – Mark Attendance

**Context:** Daily routine.

**Steps:**

1. Select employee
2. Choose date
3. Select status
4. Save

**Expected Outcome:** Attendance recorded.

**Edge Cases:**

- Already marked
- Missing inputs
- Network error

---

### Scenario 3 – View Attendance

**Context:** Manager asks for history.

**Steps:**

1. Open employee
2. System fetches records

**Expected Outcome:** Chronological list displayed.

**Edge Cases:**

- No records
- Slow API

---

## 8. Non-Functional Requirements

### Performance

- API response under 2 seconds
- UI interactive within 3 seconds

### Security

- Input validation required
- Graceful error handling

### Accessibility

- Clear labels
- Readable layout and contrast

### Scalability

- Support up to 1,000 employees without UI issues

---

## 9. Dependencies & Constraints

### Technical

- REST APIs mandatory
- Persistent database required

### Business

- Time limit: 6–8 hours
- Working deployment required

### External

- Hosting platform
- Database provider

---

## 10. Timeline

### MVP

Employee management + attendance marking & viewing.

### V1.0

Validation polish, UI states, deployment, README.

---
