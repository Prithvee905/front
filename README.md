# 🌌 User Directory Dashboard

A modern, high-performance frontend dashboard built with **React**, **Vite**, and **Tailwind CSS**. This application serves as a seamless directory for team lookup and metadata management.

## ✨ Features

- **Dynamic Search**: Real-time client-side filtering by name and email.
- **Smart Sorting**: Multi-column sorting (Name, Company) with visual indicators.
- **Deep Navigation**: Full-featured user profile pages with geographical and corporate metadata.
- **Premium UI**: 
  - Glassmorphism design elements.
  - Interactive hover states and micro-animations.
  - Custom Inter-based typography.
  - Responsive sidebar and desktop layout.
- **Error Handling**: Graceful loading states and connection retry logic.

## 🚀 Quick Start

Follow these steps to launch the dashboard locally:

1. **Install Dependencies** (Skip if already done):
   ```powershell
   npm install
   ```

2. **Launch Development Server**:
   ```powershell
   npm run dev
   ```

3. **View the Dashboard**:
   Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📂 Project Structure

```text
src/
 ├── components/     # UI Shell & Tables
 │    ├── Layout.jsx
 │    ├── UserTable.jsx
 ├── pages/           # Dynamic View Logic
 │    ├── Dashboard.jsx
 │    ├── UserDetail.jsx
 ├── services/        # API Connectivity
 │    ├── api.js
 ├── App.jsx          # Routing & Providers
 ├── main.jsx         # Entry Point
 └── index.css        # Global Styles & Tailwind
```

## 🛠️ Tech Stack

- **React 18** (Functional Components + Hooks)
- **Vite** (Next-gen build tool)
- **Tailwind CSS** (Utility-first styling)
- **React Router 6** (Navigation)
- **Lucide React** (Modern iconography)
- **JSONPlaceholder** (Mock API)

---
*Built with Nexus Core for premium developer experiences.*
