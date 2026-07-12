You are an expert full-stack developer and Odoo specialist building "TransitOps" - Smart Transport Operations Platform for the Odoo Hackathon (8-hour duration).

PROJECT OVERVIEW & BUSINESS CONTEXT:
Many logistics companies rely on spreadsheets and manual logbooks for transport operations. This causes scheduling conflicts, underutilized vehicles, missed maintenance, expired driver licenses, inaccurate expense tracking, and poor visibility.

TransitOps is a centralized, end-to-end platform that digitizes the complete lifecycle: vehicle registration, driver management, dispatching, maintenance, fuel logging, expense management, and analytics. It enforces business rules and provides operational insights.

TARGET USERS:
- Fleet Manager: Oversees fleet assets, maintenance, vehicle lifecycle, operational efficiency.
- Driver: Creates trips, assigns vehicles/drivers, monitors deliveries.
- Safety Officer: Ensures compliance, tracks licenses, monitors safety scores.
- Financial Analyst: Reviews expenses, fuel, maintenance costs, profitability.

FUNCTIONAL REQUIREMENTS:
1. Authentication: Secure login (email/password), Role-Based Access Control (RBAC). Only authenticated users access the app.
2. Dashboard: KPIs (Active Vehicles, Available Vehicles, Vehicles in Maintenance, Active Trips, Pending Trips, Drivers On Duty, Fleet Utilization %). Filters by vehicle type, status, region.
3. Vehicle Registry: Master list with Registration Number (unique), Name/Model, Type, Max Load Capacity, Odometer, Acquisition Cost, Status (Available, On Trip, In Shop, Retired).
4. Driver Management: Profiles with Name, License Number, License Category, Expiry Date, Contact, Safety Score, Status (Available, On Trip, Off Duty, Suspended).
5. Trip Management: Create trips by selecting source, destination, available vehicle, available driver, cargo weight, planned distance. Lifecycle: Draft → Dispatched → Completed → Cancelled.
6. Maintenance: Create records for vehicles. Adding to "Maintenance Log" auto-switches status to "In Shop" and removes from dispatch pool.
7. Fuel & Expense Management: Record fuel (liters, cost, date), tolls, maintenance. Auto-compute total operational cost (Fuel + Maintenance) per vehicle.
8. Reports & Analytics: Fuel Efficiency (Distance/Fuel), Fleet Utilization, Operational Cost, Vehicle ROI {[(Revenue - (Maintenance + Fuel))/Acquisition Cost]}. Support CSV export; PDF optional.

MANDATORY BUSINESS RULES:
- Vehicle registration number unique.
- Retired/In Shop vehicles never in dispatch selection.
- Drivers with expired licenses or Suspended status cannot be assigned.
- A driver/vehicle already On Trip cannot be assigned to another.
- Cargo weight ≤ vehicle's max load capacity.
- Dispatching auto-changes vehicle & driver to On Trip.
- Completing trip auto-changes both back to Available.
- Cancelling dispatched trip restores both to Available.
- Active maintenance record → vehicle to In Shop.
- Closing maintenance restores to Available (unless Retired).

EXAMPLE WORKFLOW:
Step 1: Register Van-05 (500kg max). Status=Available.
Step 2: Register driver Alex with valid license.
Step 3: Create trip with 450kg cargo.
Step 4: System validates & allows dispatch.
Step 5: Statuses update to On Trip.
Step 6: Complete trip with final odometer & fuel.
Step 7: Statuses back to Available.
Step 8: Create maintenance (Oil Change) → In Shop.
Step 9: Reports update with latest data.

EXPECTED DATABASE ENTITIES: Users, Roles, Vehicles, Drivers, Trips, Maintenance Logs, Fuel Logs, Expenses.

MANDATORY DELIVERABLES:
- Responsive web interface (mobile + desktop).
- Authentication with RBAC.
- Full CRUD for Vehicles & Drivers.
- Trip Management with validations.
- Automatic status transitions.
- Maintenance workflow.
- Fuel & Expense tracking.
- Dashboard with KPIs.

Implement this as a complete, production-ready, beautiful application. Use modern UI/UX (clean, intuitive, professional logistics-themed design with Tailwind or equivalent). Include data validation, error handling, loading states, success messages. Make it demo-ready with sample data.

Generate the full project structure, all code files, setup instructions, and any necessary seed data. Prioritize functionality that strictly meets mandatory requirements first, then polish.