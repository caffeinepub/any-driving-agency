# Specification

## Summary
**Goal:** Build “Any Driving Agency,” a simple dashboard to manage a driver directory (with license details), manage vacancies, and fill vacancies by assigning a driver.

**Planned changes:**
- Create the app shell with navigation: Drivers, Vacancies, and Match/Fill Vacancy; ensure all UI text is in English.
- Add backend data models + APIs for drivers (create/update/list/get), including: full name, driver type (Four-wheeler/Truck), license number, license expiry date, and optional notes; support filtering by driver type.
- Build Drivers UI: searchable/filterable driver list and a driver detail view that clearly shows license number and expiry date.
- Add backend data models + APIs for vacancies (create/update/list/get), including: title, required driver type, location, and status (Open/Closed); support filtering by status and required driver type.
- Build Vacancies UI: create/list vacancies, vacancy details, and a “Find Matching Drivers” action showing drivers of the required type with clickable access to driver details.
- Implement an assignment workflow to select a driver for a vacancy, mark the vacancy filled/closed, and display the selected driver in vacancy details (and reflect status in vacancy list).
- Apply a consistent driving-agency dashboard theme (responsive layout; primary styling not blue/purple).
- Add generated branding assets and display the logo in the header and a hero/banner on a landing/overview area.

**User-visible outcome:** Users can browse/search/filter drivers with license details, create and manage vacancies, find matching drivers for a vacancy, assign a driver to fill it (closing the vacancy), and see the filled status and assigned driver in the UI with consistent branding and theme.
