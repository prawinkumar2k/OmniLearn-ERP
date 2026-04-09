# 🎓 OmniLearn ERP — Next-Gen Institutional Management Platform

[![Built with React](https://img.shields.io/badge/Frontend-React%2018-blue?logo=react)](https://reactjs.org/)
[![Database: Supabase](https://img.shields.io/badge/BaaS-Supabase-green?logo=supabase)](https://supabase.com/)
[![Styled with Tailwind](https://img.shields.io/badge/Styles-Tailwind%20CSS-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Build-Vite-646CFF?logo=vite)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 📖 Overview

**OmniLearn ERP** is a world-class, all-in-one Educational Resource Planning (ERP) and Learning Management System (LMS) designed for modern schools, colleges, and universities. 

In an era where educational institutions struggle with fragmented data and manual workflows, OmniLearn provides a unified digital ecosystem. From the moment a student applies for admission to their final graduation day, every academic lifecycle event is managed with precision, security, and real-time analytics.

### Why OmniLearn?
*   **Centralized Administration:** Manage admissions, fees, and faculty from a single dashboard.
*   **Empowered Learning:** Integrated LMS that Bridges the gap between teachers and students.
*   **Data-Driven Insights:** Comprehensive reporting and visualization for better decision-making.
*   **Enterprise-Grade Security:** Role-based access control (RBAC) backed by Supabase Auth and Row Level Security (RLS).

---

## 🧠 System Architecture

### 📊 Architecture Diagram

```mermaid
graph TD
    subgraph Client_Side [Frontend Framework]
        UI[React 18 + TypeScript]
        State[React Query + Context API]
        Style[Tailwind CSS + Shadcn UI]
    end

    subgraph Backend_Infrastructure [Backend as a Service - Supabase]
        Auth[Supabase Auth - JWT]
        DB[(PostgreSQL - Relational DB)]
        Storage[Supabase Storage - Assets]
        RealTime[Real-time Events - Phoenix Channels]
    end

    UI --> |API Calls| Auth
    UI --> |Query/Mutation| DB
    UI --> |File Upload| Storage
    RealTime -.-> |Push Updates| UI
```

### 🏗️ Architecture Explanation
OmniLearn utilizes a **Modern BaaS (Backend-as-a-Service) Architecture**. 
- **Frontend Layer:** Built with React 18 and Vite for near-instant load times. Shadcn UI ensures a premium, accessibility-first design system.
- **Service Layer:** Leveraging Supabase to handle complex backend logic (Auth, Database, Storage) via a high-performance PostgreSQL engine.
- **Relational Integrity:** Unlike NoSQL solutions, OmniLearn uses strict foreign key constraints in Postgres to ensure data consistency across student, teacher, and fee records.

---

## 🔄 Application Flow

### 📌 User Journey Flowchart

```mermaid
flowchart TD
    Start((Start)) --> Auth{Authentication}
    Auth -- Success --> RoleCheck{Check User Role}
    Auth -- Fail --> Login[Login Page]
    
    RoleCheck -- Principal --> AD[Admin Dashboard]
    RoleCheck -- Staff/Teacher --> TD[Teacher Portal]
    RoleCheck -- Student --> SD[Student Portal]

    AD --> Academics[Academic Mgmt]
    AD --> Fees[Fee Tracking]
    TD --> LMS[LMS & Assignments]
    TD --> Grades[Grading System]
    SD --> ViewGrades[View Progress]
    SD --> SubTasks[Submit Assignments]
    
    Academics --> Reports[Analytics & Exports]
    Reports --> End((End))
```

---

## 🔁 Sequence Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend (React)
    participant A as Supabase Auth
    participant D as PostgreSQL (Supabase)

    U->>F: Enter login credentials
    F->>A: signInWithPassword(email, pass)
    A-->>F: Return JWT & Profile Data
    F->>D: Fetch Role-specific Dashboard (Auth Header)
    D-->>F: Return Student/Staff Data
    F-->>U: Render Personalized UI
```

---

## 🧩 Module Breakdown

### 🏛️ Admin & Academic Module
*   **Admissions:** Automated tracking of applicant pipelines and record creation.
*   **Fees Management:** Real-time fee collection dashboard with payment status tracking.
*   **Library System:** Comprehensive cataloging and borrowing log for school resources.

### 🍎 Teacher Portal
*   **Attendance Tracking:** Digital registers for daily student monitoring.
*   **Exam Engine:** Creation and management of assessment schedules and result entry.
*   **LMS Controller:** Uploading study materials and creating digital assignments.

### 🎓 Student & Guardian Hub
*   **Performance Analytics:** Visual charts showing academic progress over time.
*   **LMS Access:** View/Download resources and submit assignments digitally.
*   **Communication:** Direct notification channel for school announcements.

---

## ✨ Features

### 🔹 Core Capabilities
*   **Role-Based Access Control (RBAC):** Distinct permissions for Principal, Staff, and Student roles.
*   **Responsive Dashboard:** Premium UI experience across Desktop, Tablet, and Mobile.
*   **Real-time Notifications:** Instant alerts for critical updates (fees, exams, results).

### 🔹 Advanced Engineering
*   **Dynamic Analytics:** Integrated **Recharts** for visualizing institutional growth and student performance.
*   **Automated Profiles:** Supabase triggers automatically create database profiles upon user sign-up.
*   **Asset Management:** Robust file storage handling for student documents and teacher resources.

---

## 🧰 Tech Stack

### Frontend
- **React 18 & Vite:** High-performance rendering and incredibly fast developer experience.
- **TypeScript:** Type-safe development to eliminate runtime errors and improve maintainability.
- **Tailwind CSS & Shadcn/UI:** Utility-first styling with accessible, unstyled components for a bespoke premium look.
- **Lucide Icons:** consistent, high-quality iconography.

### Backend & Database
- **Supabase (PostgreSQL):** Robust relational database for mission-critical data integrity.
- **Supabase Auth:** Enterprise-grade authentication with JWT.
- **Row Level Security (RLS):** Security enforced directly at the database level.

---

## 📂 Project Structure

```text
├── src/
│   ├── components/       # Reusable UI components (shadcn/ui)
│   ├── hooks/            # Custom React hooks (auth, database)
│   ├── integrations/     # Supabase client and query configurations
│   ├── lib/              # Utility functions and formatting helpers
│   ├── pages/            # Core views (Academics, LMS, Admin, Portals)
│   │   ├── academics/    # Admission and course management pages
│   │   ├── student/      # Student-specific dashboard views
│   │   └── ...           # Teacher, Fees, Library, Exams folders
│   ├── App.tsx           # Global routing and theme providers
│   └── main.tsx          # Application entry point
├── supabase/
│   ├── migrations/       # SQL schema definitions and RLS policies
│   └── config.toml       # Supabase project configuration
└── tailwind.config.ts    # Global styling and design system tokens
```

---

## ⚙️ Installation & Setup

### Prerequisites
*   Node.js (v18+ recommended)
*   Supabase Account

### Setup Steps
1. **Clone the Project:**
   ```bash
   git clone https://github.com/prawinkumar2k/OmniLearn-ERP.git
   cd OmniLearn-ERP
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment:**
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start Development Server:**
   ```bash
   npm run dev
   ```

---

## 🗄️ Database Design

### 📊 Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    users ||--|| profiles : "has profile"
    profiles ||--o{ admissions : "submits"
    profiles ||--o{ fees : "pays"
    profiles ||--o{ assignments : "enrolled in"
    teachers ||--o{ exams : "proctors"
    students ||--o{ attendance : "marks"

    profiles {
        uuid id PK
        uuid user_id FK
        string full_name
        enum role
        string employee_id
        string student_id
    }
```

---

## 🚀 DevOps & Deployment

OmniLearn is optimized for cloud deployment using a **Vercel + Supabase** workflow.

### ⚙️ Deployment Diagram

```mermaid
graph LR
    Code[Local Code] -->|Git Push| GitHub[GitHub Repo]
    GitHub -->|CI/CD| Vercel[Vercel Cloud Rendering]
    Vercel -->|Environment Variables| Supabase[(Supabase Cloud Hosting)]
```

---

## 🔮 Future Enhancements
- [ ] **AI-Powered Tutoring:** Integrated LLM for student query resolution.
- [ ] **Automated Timetabling:** Genetic algorithm for conflict-free scheduling.
- [ ] **Payment Gateway Integration:** Seamless online fee payments via Stripe/Razorpay.

---

## 📜 License
Directly licensed under the [MIT License](LICENSE).

---

<p align="center">Built with ❤️ for the future of education.</p>
