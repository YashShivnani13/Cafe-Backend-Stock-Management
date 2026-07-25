# BrewMaster Cafe OS ☕️

A comprehensive, full-stack Cafe Management System designed to streamline operations, manage inventory, and provide robust point-of-sale capabilities.

## Features

- **Point of Sale (POS):** Fast, intuitive interface for staff to take orders, apply modifiers, and process payments.
- **Kitchen Display System (KDS):** Real-time order tracking for kitchen staff to manage tickets efficiently.
- **Inventory & Stock Management:** Track ingredient levels in real-time, get low-stock alerts, and manage the kitchen log for daily usage and returns.
- **Menu Management:** Easily update menu items, categories, prices, and availability.
- **Supplier & Procurement Management:** Maintain vendor relationships, track purchase history, and compare prices.
- **Role-Based Access Control:** Secure access with different permission levels:
  - **Super Admin:** Full access across all outlets, system settings, and analytics.
  - **Admin (Manager):** Outlet-specific management, inventory, and staff oversight.
  - **Staff:** Access limited to POS, KDS, and Kitchen Log.
- **Analytics & Reports:** Detailed insights into sales, top-selling items, and stock utilization.

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS, Lucide Icons, Recharts
- **Backend & Database:** Firebase (Firestore) for real-time data synchronization
- **Build Tool:** Vite

## Deployment Instructions

This application is deployment-ready and can be hosted on any static hosting provider (e.g., Vercel, Netlify, Firebase Hosting) or Docker/Cloud Run.

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Build Steps

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Build for Production:**
   ```bash
   npm run build
   ```
   This command creates an optimized production build in the `dist/` directory.

3. **Deployment:**
   Upload the contents of the `dist/` directory to your preferred static hosting platform. If using Firebase Hosting, you can deploy using the Firebase CLI:
   ```bash
   firebase deploy --only hosting
   ```

## Author & Copyright

**Author:** Yash Shivnani

**Copyright:** This project is not for use. All rights reserved. Do not copy, distribute, or modify without explicit permission.
