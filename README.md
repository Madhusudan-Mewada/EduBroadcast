# EduCast - Content Broadcasting System

EduCast is a comprehensive content broadcasting and management platform designed specifically for educational institutions. It allows teachers to upload educational content, principals to review and approve/reject it, and students to view the live broadcast seamlessly.

## 🚀 Quick Start Guide

Follow these steps to run the application on your local machine.

### 1. Installation
First, install all the required dependencies:
```bash
npm install
```

### 2. Run the Application
Start the development server:
```bash
npm run dev
```
The application will start, usually on `http://localhost:5173`. Open this URL in your browser.

---

## 🔐 Test Login Credentials

The application uses a simulated mock authentication system. Use the following credentials to test different roles:

**Teacher Login:**
* **Email:** `teacher@example.com`
* **Password:** `password`

**Principal Login:**
* **Email:** `principal@example.com`
* **Password:** `password`

**Student Login:**
* Students **do not need** to login. They can click on the **"Join Live Class Broadcast"** button on the login page or directly visit the `/live` URL.

---

## 👥 Roles & Features Overview

### 1. Teacher Module
Teachers are responsible for creating and scheduling educational content.
* **Teacher Dashboard (`/teacher/dashboard`):** Provides an overview of total uploads, approved, pending, and rejected content.
* **Upload Content (`/teacher/upload`):** Teachers can upload images (JPG/PNG/GIF), add a title, subject, description, and schedule the broadcast `startTime` and `endTime`.
* **My Content (`/teacher/my-content`):** A paginated directory where the teacher can search, filter, and track the status of all their uploaded content.

### 2. Principal Module
Principals act as moderators to ensure the quality of the content.
* **Principal Dashboard (`/principal/dashboard`):** System-wide overview of all content created by all teachers.
* **Pending Approvals (`/principal/pending`):** Principals can review pending content. They can **Approve** it (making it eligible to go live) or **Reject** it (requires a mandatory feedback reason for the teacher).
* **All Content (`/principal/all-content`):** The master directory to search and filter through every piece of content in the system.

### 3. Student (Live) Section
Students are the consumers of the broadcast.
* **Live Broadcast (`/live`):** A public-facing, responsive page that automatically displays content that is currently "Live" (i.e., its status is `approved` AND the current time falls between its `startTime` and `endTime`).
* **Auto-Refresh:** The student page automatically polls the server every 30 seconds to fetch the latest live broadcast without needing to refresh the page manually.

---

## 🏗️ Project Architecture & Code Flow

The codebase is structured following best practices for scalability and maintainability:

```text
src/
├── components/          # Reusable UI components (DRY principle)
│   ├── Layout/          # MainLayout, Navbar
│   └── UI/              # Button, Input, Select, Badge, Modal, ThemeToggle
├── context/             # Global state management
│   ├── AuthContext      # Manages user session & localStorage
│   └── ThemeContext     # Manages Light/Dark mode
├── pages/               # Application views
│   ├── Login.jsx        
│   ├── Live.jsx         
│   ├── TeacherDashboard.jsx
│   ├── PrincipalDashboard.jsx
│   └── ...
├── services/            # API abstraction layer
│   ├── apiClient.js     # Axios instance config
│   ├── auth.service.js  
│   ├── content.service  # Handles mock data generation & CRUD
│   └── approval.service 
└── App.jsx              # Routing & Protected Route configuration
```

### 🔄 How Data Flows (The Mock System)
Since there is no real backend connected yet, the `services` folder acts as a mock backend:
1. **API Call:** When a component needs data, it calls a function in the `services/` directory.
2. **Try/Catch Fallback:** The service tries to make a real `axios` request to a backend endpoint.
3. **Mock Data Generation:** Since the backend is not running, the `catch` block intercepts the error, simulates a network delay (e.g., 500ms), and returns perfectly formatted **Mock Data** (e.g., generating 500 dummy records using `Math.random`).
4. **UI Update:** The React components receive this mock data and render the UI exactly as they would with a real backend.

### 🎨 Theme & Responsiveness
* **Tailwind CSS v4** is used for styling.
* The application supports both **Light and Dark mode** globally (handled by `ThemeContext` and Tailwind's `@custom-variant dark`).
* Every screen (including complex data tables) is fully responsive and optimized for mobile devices.
