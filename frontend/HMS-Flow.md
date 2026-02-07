# Application Flow Documentation

**Product:** HRMS Lite  
**Owner:** Dhananjay Pundir  
**Audience:** Engineers, reviewers, future contributors

---

## 1. Entry Points

### Primary Entry Points

- **Direct URL `/`**
  - System checks authentication.
  - If authenticated → redirect to `/dashboard`.
  - If not → redirect to `/login`.

- **Direct URL `/login`**
  - Shows login form.
  - If already authenticated → redirect to `/dashboard`.

---

### Secondary Entry Points

There are no deep links, campaigns, or OAuth providers in this version.

---

## 2. Core User Flows

---

# Flow 1 – Authentication (Login)

**Goal:** Admin gains secure access.  
**Entry Point:** `/login`  
**Frequency:** Every session until token stored.

---

## Happy Path

### Screen: Login

- Elements:
  - Email input
  - Password input
  - Login button
- User Action:
  - Enters credentials
  - Clicks login
- Validation:
  - Required fields
  - Email format

### System

- Sends authentication request.
- Receives JWT tokens.
- Stores tokens.
- Fetches current user.

### Redirect

→ `/dashboard`

### Success State

User sees dashboard with sidebar.

---

## Error States

### Invalid Credentials

- Display: `Invalid email or password`
- Stay on page.
- Allow retry.

### Server Down

- Display toast: `Unable to login. Try again.`
- Retry possible.

### Network Failure

- Display: `Network error. Check connection.`

---

## Edge Cases

- User refreshes after login → session restored via token.
- Token expired → redirect to login.

---

## Exit Points

- Success → Dashboard
- Failure → Remain on login

---

---

# Flow 2 – View Employees

**Goal:** Admin sees all employees.  
**Entry:** Sidebar → Employees  
**Frequency:** Very high.

---

## Happy Path

### Screen: Employee List `/employees`

**System**

- Trigger fetch employees.

**UI States**

- Loading spinner.
- Data table once loaded.

**Table Columns**

- Employee ID
- Name
- Email
- Department
- Actions

---

## Error States

### API Failure

- Show error state with retry.

### Empty

- Show: `No employees yet`
- CTA → Add employee.

---

## Edge Cases

- Token expired → redirect login.

---

## Exit Points

- Add Employee
- Delete Employee
- Go to Attendance

---

---

# Flow 3 – Add Employee

**Goal:** Create employee.  
**Entry:** Employees page → Add button.

---

## Happy Path

### Screen: Add Employee Modal/Page

User fills:

- employee_id
- full_name
- email
- department

### On Submit

System validates → sends request.

### Success

- Close modal.
- Refresh list.
- Toast: `Employee created`.

---

## Error States

### Missing Fields

Inline messages.

### Invalid Email

Inline validation.

### Duplicate Employee ID

Message: `Employee ID already exists`.

### Server Error

Toast error.

---

## Edge Cases

User closes modal → no save.

---

## Exit

Back to list.

---

---

# Flow 4 – Delete Employee

**Goal:** Remove record.

---

## Happy Path

Click delete → confirmation modal.

If confirmed:

- Delete request.
- Refresh list.
- Toast success.

---

## Error States

- Not found → show message.
- Failure → retry.

---

## Edge Cases

Already deleted in another session.

---

---

# Flow 5 – Mark Attendance

**Goal:** Record present/absent.

**Entry:** Attendance page.

---

## Happy Path

### Screen: Attendance `/attendance`

User selects:

- employee
- date
- status

Submit.

System:

- Validate.
- Prevent duplicate.
- Save.

Show success.

---

## Error States

### Duplicate

`Attendance already marked for this date`.

### Missing fields

Inline errors.

### Employee not found

Error toast.

---

## Exit

Remain on page with refreshed data.

---

---

# Flow 6 – View Attendance per Employee

**Goal:** See history.

---

## Happy Path

Select employee.

System fetches records.

Display:

- Date
- Status

---

## Error

Retry state.

---

## Empty

`No attendance records`.

---

---

# Flow 7 – Dashboard Summary (Bonus but expected)

**Goal:** Quick overview.

---

## Happy Path

On load:

- Fetch total employees.
- Fetch today's attendance.
- Fetch totals.

Show KPI cards.

---

## Error

Card-level error.

---

---

## 3. Navigation Map

/
├── login
└── (authenticated)
├── dashboard
├── employees
│ ├── add
│ └── delete
└── attendance

---

### Navigation Rules

- All routes except `/login` require authentication.
- Unauthorized → redirect `/login`.
- Sidebar persists across authenticated pages.

---

## 4. Screen Inventory

---

### Screen: Login

- Route: `/login`
- Access: Public
- Purpose: Authenticate
- States: default, loading, error

---

### Screen: Dashboard

- Route: `/dashboard`
- Access: Authenticated
- Purpose: Summary
- States: loading, error, success

---

### Screen: Employees

- Route: `/employees`
- Access: Authenticated
- Purpose: CRUD employees
- States: loading, empty, error, success

---

### Screen: Attendance

- Route: `/attendance`
- Access: Authenticated
- Purpose: mark + view
- States: loading, empty, error

---

## 5. Interaction Patterns

---

### Form Submission

- Validate instantly.
- Disable while submitting.
- Success → toast + refresh.
- Error → keep data.

---

### Data Fetching

- Show spinner.
- Retry available.

---

### Mutation

- On success → invalidate queries.

---

## 6. Decision Points

IF user has token
THEN allow app
ELSE
redirect to login

IF employee list empty
THEN show empty state
ELSE
show table

IF attendance exists for date
THEN block duplicate
ELSE
create

---

## 7. Error Handling Flows

---

### 401 Unauthorized

→ Clear session → login.

### 404

Friendly message.

### 500

Toast + retry.

### Network Offline

Show retry.

---

## 8. Responsive Behavior

### Mobile

- Sidebar collapses.
- Tables scroll.

### Desktop

- Full layout.

---

## 9. Animations & Transitions

- Page change → fade.
- Modal → scale.
- Success → toast.

---

## Golden Rule

Every action must lead to:

- another page
- updated state
- or visible feedback

Never silence.

---
