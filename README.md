# Help Study Abroad – Frontend Technical Assessment

## 🚀 Project Overview

This project is a modern, responsive admin panel built using **Next.js (App Router)**, **Material UI (MUI)**, and **Zustand** for state management.

All backend data is integrated using the public API:
https://dummyjson.com/

The application includes authentication, protected routes, pagination, search, filtering, and dynamic detail pages.

---

## 🛠 Tech Stack

- Next.js 14 (App Router)
- Material UI (MUI)
- Zustand
- Axios
- DummyJSON API

---

## 🔐 Authentication

- Login using DummyJSON Auth API
- Token stored in Zustand and localStorage
- Protected dashboard routes
- Redirect unauthenticated users to login

### Test Credentials

Username: emilys  
Password: emilyspass  

---

## 👥 Users Module

### Users List
- API-side pagination using limit & skip
- Search functionality
- Responsive MUI table
- Displays name, email, phone

### Single User Page
- Full user details
- Back navigation

---

## 🛍 Products Module

### Products List
- API-side pagination
- Search functionality
- Category filter (slug-based)
- Responsive MUI grid layout

### Single Product Page
- Full product details
- Back navigation

---

## 🧠 State Management (Zustand)

Zustand manages:

- Authentication state
- Users state
- Products state
- Pagination state
- Categories

### Why Zustand?

- Minimal boilerplate
- Lightweight
- Built-in async support
- Cleaner than Redux for small-medium apps

---

## ⚡ Performance Optimization

- API-side pagination reduces payload size
- Data fetched only when needed
- Centralized state management
- Optimized rendering

---

## 📂 Folder Structure

src/
 ├── app/
 │    ├── login/
 │    ├── dashboard/
 │    ├── users/
 │    │     └── [id]/
 │    ├── products/
 │    │     └── [id]/
 ├── store/
 ├── components/

---

## 🔧 Setup Instructions

1. Install dependencies:
npm install

2. Run development server:
npm run dev

3. Open:
http://localhost:3000/login

---

## ✅ Assignment Requirements Covered

✔ Authentication  
✔ Protected Routes  
✔ Pagination  
✔ Search  
✔ Category Filter  
✔ Detail Pages  
✔ Zustand State  
✔ Async API Calls  
✔ Responsive MUI UI  
✔ Clean Structure  

