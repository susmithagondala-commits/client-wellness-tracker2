# Client Wellness Programme Tracker — HYU Wellness

HYU Wellness Client Wellness Programme Tracker is a professional, high-performance full-stack web application designed to replace disjointed spreadsheet logs and messaging updates. 

This application is built using **TypeScript, React 19, Tailwind CSS v4, Express, and an integrated SQLite Database**, delivering persistent client goals, session attendance records, automated renewal alert flags, and business reports.

---

## 📂 Project Structure

```bash
├── package.json           # Scripts, dependencies, and bundler configurations
├── server.ts              # Express.js backend server and API route handlers
├── database.sqlite        # SQLite persistent database store
├── metadata.json          # Applet settings and frame metadata
├── vite.config.ts         # Vite bundler options
├── server/
│   └── db.ts              # SQLite database creation, schema seeding, and CRUD queries
└── src/
    ├── main.tsx           # React virtual DOM seed entry-point
    ├── App.tsx            # Master layout state coordinator and UI view router
    ├── index.css          # Plus Jakarta Sans typography and Tailwind styles
    ├── types.ts           # Unified type definitions (Client, Stats, Alerts)
    └── components/
        ├── Login.tsx              # Secure administrator authentication screen
        ├── Sidebar.tsx            # Core navigation sidebar and user controls
        ├── DashboardView.tsx      # Count metrics, alert panels, and recent admittances
        ├── ClientListView.tsx     # Client database table with query filter options
        ├── ClientForm.tsx         # Add/edit form with automated date and telephone validation
        ├── ClientDetailModal.tsx  # Interactive medical profile drawer overlays
        └── ReportsView.tsx        # Styled Pie and Bar charts for business intelligence
```

---

## 🗄️ SQLite Database Schema

The database relies on an integrated high-performance **SQLite3 engine**.

### 1. SQL Table Creation Script (`CREATE TABLE`)
```sql
CREATE TABLE IF NOT EXISTS clients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  client_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  wellness_goal TEXT NOT NULL,
  programme_type TEXT NOT NULL,
  session_attendance INTEGER DEFAULT 0,
  progress_milestone TEXT NOT NULL,
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  renewal_date TEXT NOT NULL,
  status TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
```

### 2. Sample Data Insertion Script (`INSERT INTO` Seed)
```sql
-- Initial pre-seeded database portfolios (relative to standard June 15, 2026 current baseline date)
INSERT INTO clients (client_name, email, phone, wellness_goal, programme_type, session_attendance, progress_milestone, start_date, end_date, renewal_date, status) VALUES 
('Sarah Jenkins', 'sarah.j@example.com', '+1-555-0192', 'Weight Loss & Cardiovascular Health', 'Weight Management', 12, 'Lost 4kg, improved running endurance', '2026-04-01', '2026-07-01', '2026-06-18', 'Active'),
('Marcus Chen', 'm.chen@example.com', '+1-555-0143', 'Core Strength & Back Pain Reduction', 'Pilates Reformer', 8, 'Reduced lower back pain, posture improved', '2026-05-10', '2026-08-10', '2026-07-25', 'Active'),
('Elena Rostova', 'elena.r@example.com', '+1-555-0177', 'Stress Reduction & Mindfulness', 'Yoga & Meditation', 10, 'Completed mindfulness baseline, better sleep quality', '2026-05-01', '2026-06-15', '2026-06-20', 'Active'),
('David Beckham', 'david.b@example.com', '+1-555-0185', 'Muscle Gain & Strength Training', 'Personal Training', 24, 'Increased bench press by 15kg, gained 3kg muscle mass', '2026-01-10', '2026-04-10', '2026-04-05', 'Completed'),
('Olivia Martinez', 'olivia.m@example.com', '+1-555-0111', 'Flexibility & Functional Movement', 'Physiotherapy Active Care', 4, 'Improved shoulder range of motion by 20 degrees', '2026-06-01', '2026-09-01', '2026-08-25', 'Active'),
('Robert Taylor', 'robert.t@example.com', '+1-555-0204', 'Athletic Athletic Conditioning', 'HIIT & Conditioning', 0, 'Awaiting consultation', '2026-06-20', '2026-09-20', '2026-09-15', 'Pending');
```

---

## ⚙️ Running Locally in VS Code

Follow these straightforward developmental steps to launch and manage the system on your developer machine:

### 🛡️ Prerequisites
Install the following core tools on your workstation:
* [Node.js](https://nodejs.org/en/) (Version 18 or above recommended)
* [VS Code](https://code.visualstudio.com/) editor

### 🚀 Bootstrapping Walkthrough

1. **Download and Extract Project**
   Extract the package directory or pull your code and open the main folder directly inside VS Code:
   ```bash
   code .
   ```

2. **Open the Integrated Terminal**
   Open the VS Code Terminal panel (`Ctrl + `` or via the menu: *Terminal > New Terminal*).

3. **Install Project Dependencies**
   Run the package coordinator to fetch standard modules (Vite, React, Express, Lucide, Recharts and Better-SQLite3):
   ```bash
   npm install
   ```

4. **Boot Up the Fullstack Development Server**
   Start the application:
   ```bash
   npm run dev
   ```
   *The server automatically launches the Express endpoints, boots the in-memory/disk SQLite DB, and starts the Vite frontend router.

5. **Interact in Your Web Browser**
   Open your preferred browser (Chrome, Edge, or Safari) and navigate to the local hosting client:
   ```
   http://localhost:3000
   ```

---

## 🔑 Administrator Access Details

Use these credential fields to authenticate your sessions or test workflow actions on the Login Card:
* **Username**: `admin`
* **Password**: `admin123`

---

## 🎯 High-Fidelity Features Implemented

* **Renewal Warning Banner**: Shows visual count and warnings for program expirations within 7 days.
* **Faced Status Filtering**: Filter clients by active levels, target goals, or physical categories.
* **Interactive Data Insights**: Charts for Programme Distributions, Status metrics, and top Attendance.
* **Dual-Confirm Delete Safeguards**: Prevents accidental profile wipes with active feedback alerts.
* **Dynamic Search**: Instant responsive indexing across names, email IDs, and health goals.
