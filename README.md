# WMS SaaS Central - Frontend Application

A modern, high-performance web interface for a Warehouse Management System (WMS) operating under a Software as a Service (SaaS) model.

This Next.js application acts as the central orchestration layer, providing a unified, premium user experience while consuming data from a polyglot microservices architecture.

---

## Architecture Overview

This frontend connects to three distinct backend microservices, each responsible for a specific domain of the application:

* **Users Service:** Built with PHP (Laravel). Manages client authentication, profiles, and Role-Based Access Control (RBAC) using Spatie.
* **Products Service:** Built with Ruby (Rails). Manages the catalog, SKUs, pricing, and inventory quantities.
* **Transactions Service:** Built with Java (Spring Boot). Handles the core business logic of orders, stock movements, and status lifecycle.

---

## Core Modules & Features

The interface is divided into three main modules, each featuring a distinct color palette and specific business rules.

### 1. Client Management (Pink Palette)
* **Listing:** Cursor-based pagination for high-performance data retrieval.
* **Creation:** Comprehensive form handling including password confirmation and boolean status toggles.
* **Visualization:** Read-only displays for system-generated UUIDs, timestamps, and assigned Roles/Permissions.
* **Security:** Visual locking mechanisms to indicate that permission management is handled by a separate security module.

### 2. Product Catalog (Rose Palette)
* **Listing:** Numeric pagination with dynamic stock status indicators (e.g., low stock alerts).
* **Creation:** Strict type handling for monetary values (float) and quantities (integers).
* **Editing:** Protection of system metadata. UUIDs and registration dates are locked from user modification to ensure traceability.

### 3. Transaction Flow (Fuchsia Palette)
* **Dynamic Generation:** Real-time fetching from both the Users (PHP) and Products (Ruby) APIs to populate creation forms.
* **Item Management:** Dynamic addition and removal of items within a single transaction payload, including automatic subtotal calculations.
* **Lifecycle Rules:** Strict status management (`PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELED`).
* **Immutability:** Once a transaction reaches a terminal status (`COMPLETED` or `CANCELED`), the UI automatically locks further edits to ensure audit integrity.

---

## Technical Stack

* **Framework:** Next.js (App Router)
* **UI Library:** React
* **Styling:** Tailwind CSS (featuring Glassmorphism and custom gradients)
* **Icons:** Lucide React
* **Data Fetching:** Custom native Fetch wrapper (`fetchService`) for centralized error handling and API routing.

---