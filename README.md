# StayFlow — Hotel Management System

A modern, full-featured hotel property management (PMS) dashboard built with **React 18 + Vite**. Manage rooms, reservations, guests, housekeeping, and billing from a single SaaS-style interface.

This is a **self-contained demo application** — all data lives in your browser's `localStorage`. Every action persists across reloads until you click **Reset demo data**.

## Features

Scoped from what real 2025–2026 hotel PMS platforms ship (reservation management, front desk, housekeeping, billing, guest CRM):

- **Dashboard** — KPI cards (occupancy rate, active reservations, revenue collected, open housekeeping tasks), a room-status bar chart, and a housekeeping-progress donut chart.
- **Reservations** — bookings with check-in/check-out dates and Confirmed / Checked In / Checked Out / Cancelled status.
- **Rooms** — room inventory with type, floor, nightly rate, and Available / Occupied / Reserved / Maintenance status.
- **Guests** — guest directory with nationality, stay count, and VIP flag.
- **Housekeeping** — cleaning/maintenance tasks by room with priority and progress status.
- **Billing** — guest folios with Paid / Pending status.
- **Maintenance Requests** — room-level facility issues with priority and Open / In Progress / Resolved status.
- **Staff** — hotel personnel directory across departments and shifts.
- **Services & Amenities** — spa, dining, recreation, and transport offerings with pricing and availability.
- **Events & Banquets** — hall bookings for weddings, corporate events, and private functions.

Every list includes live search, add/edit modals with validation, and delete-with-confirmation. Use the ↺ icon in the top bar to reset to the original seed data.

## Tech stack

React 18 · React Router v6 (HashRouter) · Vite 5 · plain CSS design system · zero backend (localStorage-backed state) · dependency-free hand-built SVG/CSS charts.

## Getting started

Requires [Node.js](https://nodejs.org) 18+.

```bash
cd hotel-management-system
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Project structure

```
hotel-management-system/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx            # shell, nav, routes
│   ├── index.css          # design system
│   ├── store.jsx          # DataProvider + ToastProvider
│   ├── components/UI.jsx  # Sidebar, Topbar, DataTable, FormModal, charts
│   ├── data/seed.js       # demo data + form schemas
│   └── pages/Pages.jsx    # Dashboard + 9 module pages
```

## Data model

| Collection      | Key fields                                                              |
|-------------------|----------------------------------------------------------------------|
| `rooms`            | roomNumber, type, floor, rate, status                                |
| `reservations`     | guestName, roomNumber, checkIn, checkOut, guests, status             |
| `guests`           | name, email, phone, nationality, vip, visits                         |
| `housekeeping`     | roomNumber, task, assignedTo, status, priority                       |
| `billing`          | guestName, roomNumber, amount, date, status                          |
| `staff`            | name, role, department, shift, phone, status                         |
| `amenities`        | serviceName, category, price, availability, description              |
| `maintenanceRequests` | roomNumber, issue, reportedBy, priority, dateReported, status     |
| `events`           | eventName, eventType, hallName, date, organizer, guestCount, status  |

Stored under the `stayflow_hotel_data_v1` key in `localStorage`.

## User guide

1. Use the sidebar to move between Front Desk and Operations modules.
2. Search any table from its toolbar; add records via "+ Add"; edit with the pencil icon; delete with the trash icon (confirmation required).
3. Reservation status doubles as check-in/check-out tracking (Confirmed → Checked In → Checked Out).
4. Reset demo data anytime via the ↺ icon in the top bar.

## Extending this project

To move from demo to production: swap `src/store.jsx`'s localStorage calls for a real backend/database, integrate channel-manager APIs (Booking.com, Expedia), add dynamic/revenue-managed pricing, and connect real payment processing for folios.
