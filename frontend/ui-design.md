# UI Design System

**Product:** HRMS Lite  
**Owner:** Dhananjay Pundir  
**Purpose:** Provide a consistent, scalable, SaaS-grade interface foundation.

---

## 1. Design Principles

### Clarity

Every element must communicate purpose instantly.

### Consistency

Patterns repeat across screens (forms, tables, buttons).

### Efficiency

Minimize clicks and cognitive load.

### Accessibility

WCAG 2.1 AA compliance minimum.

### Predictability

User should always know what happens next.

---

---

## 2. Design Tokens

---

## Color Palette

### Primary (Brand)

```css
--color-primary-50:  #eff6ff;
--color-primary-100: #dbeafe;
--color-primary-200: #bfdbfe;
--color-primary-300: #93c5fd;
--color-primary-400: #60a5fa;
--color-primary-500: #3b82f6;
--color-primary-600: #2563eb;
--color-primary-700: #1d4ed8;
--color-primary-800: #1e40af;
--color-primary-900: #1e3a8a;
Neutral
--color-neutral-50:  #f9fafb;
--color-neutral-100: #f3f4f6;
--color-neutral-200: #e5e7eb;
--color-neutral-300: #d1d5db;
--color-neutral-400: #9ca3af;
--color-neutral-500: #6b7280;
--color-neutral-600: #4b5563;
--color-neutral-700: #374151;
--color-neutral-800: #1f2937;
--color-neutral-900: #111827;
Semantic
--color-success: #10b981;
--color-warning: #f59e0b;
--color-error:   #ef4444;
--color-info:    #3b82f6;
Usage Rules
Type	Usage
Primary	CTAs, focus, links
Neutral	Text, borders, backgrounds
Success	Confirmations
Warning	Caution
Error	Destructive & failures
Info	Tips
Typography
--font-sans: 'Inter', system-ui, sans-serif;
--font-mono: 'Fira Code', monospace;
Sizes
--text-xs: 0.75rem;
--text-sm: 0.875rem;
--text-base: 1rem;
--text-lg: 1.125rem;
--text-xl: 1.25rem;
--text-2xl: 1.5rem;
--text-3xl: 1.875rem;
--text-4xl: 2.25rem;
Weights
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
Rules
Headings → semibold/bold

Labels → medium + small

Body → normal

Spacing
--spacing-1: 4px;
--spacing-2: 8px;
--spacing-3: 12px;
--spacing-4: 16px;
--spacing-6: 24px;
--spacing-8: 32px;
--spacing-12: 48px;
--spacing-16: 64px;
Default padding = spacing-4.

Radius
--radius-sm: 2px;
--radius-base: 4px;
--radius-md: 6px;
--radius-lg: 8px;
--radius-xl: 12px;
Shadows
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
--shadow-md: 0 4px 6px rgba(0,0,0,0.1);
--shadow-lg: 0 10px 15px rgba(0,0,0,0.1);
3. Layout System
Container
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  {children}
</div>
Sidebar Layout
<div className="flex h-screen">
  <aside className="w-64 border-r border-neutral-200" />
  <main className="flex-1 overflow-y-auto p-6" />
</div>
Breakpoints
Name	Size
sm	640px
md	768px
lg	1024px
xl	1280px
4. Component Library
Button
Primary
<button className="
px-4 py-2
bg-primary-600 hover:bg-primary-700
text-white font-medium
rounded-lg
transition
focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
disabled:opacity-50 disabled:cursor-not-allowed
">
Save
</button>
Secondary
<button className="
px-4 py-2
bg-neutral-100 hover:bg-neutral-200
text-neutral-900
rounded-lg
">
Cancel
</button>
Danger
<button className="
px-4 py-2
bg-error hover:bg-red-600
text-white
rounded-lg
">
Delete
</button>
Usage Rules
One primary per section.

Danger always requires confirmation.

Disable during API calls.

Input Field
<div className="space-y-1">
  <label className="text-sm font-medium text-neutral-700">
    Full Name
  </label>
  <input
    className="
    w-full px-3 py-2
    border border-neutral-300
    rounded-md
    focus:ring-2 focus:ring-primary-500
    "
  />
</div>
Error
<p className="text-sm text-error">This field is required</p>
Card
<div className="
bg-white
border border-neutral-200
rounded-lg
shadow-sm
p-6
">
  {children}
</div>
Modal
<div className="fixed inset-0 flex items-center justify-center z-50">
  <div className="absolute inset-0 bg-black/40" />
  <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
    {content}
  </div>
</div>
Table (Core for HRMS)
<table className="w-full text-sm">
  <thead className="bg-neutral-50">
    <tr>
      <th className="p-3 text-left">ID</th>
      <th className="p-3 text-left">Name</th>
      <th className="p-3 text-left">Department</th>
    </tr>
  </thead>
  <tbody>
    {rows}
  </tbody>
</table>
Toast / Alerts
Success
<div className="bg-success/10 text-success px-4 py-3 rounded">
  Employee created successfully.
</div>
Error
<div className="bg-error/10 text-error px-4 py-3 rounded">
  Something went wrong.
</div>
5. Accessibility Guidelines
Contrast ratio ≥ 4.5:1

All buttons keyboard reachable

Visible focus ring

Labels required

aria-invalid for errors

6. Animation
Default: 200ms ease-in-out

Animate opacity + transform only

7. Icon System
Library: Lucide React

import { Trash } from "lucide-react";

<Trash className="w-4 h-4" />
8. State Indicators
Loading Spinner
<div className="animate-spin h-6 w-6 border-b-2 border-primary-600 rounded-full" />
Empty State
<div className="text-center py-12">
  <p className="text-neutral-500">No data available</p>
</div>
Error
<div className="text-error">
  Failed to load. Retry.
</div>
9. Responsive Rules
Mobile
Sidebar collapses

Tables horizontal scroll

Desktop
Multi-column allowed

Touch targets ≥ 44px.

10. Performance
Lazy load routes

Avoid heavy re-renders

Memo where useful

11. Browser Support
Chrome / Edge / Safari / Firefox (last 2 versions)

Final Rule
If a UI addition breaks consistency →
update the design system, not the component.

```
