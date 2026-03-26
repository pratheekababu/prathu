# 🛡️ Academic Data Tamper Detection Platform
### MongoDB Edition — Node.js + Express + Mongoose

---

## 📁 Project Structure

```
atd-mongo/
├── backend/
│   ├── server.js                   ← Express entry point
│   ├── seed.js                     ← One-time data seeder
│   ├── .env                        ← Environment config
│   ├── package.json
│   ├── config/
│   │   └── db.js                   ← Mongoose connection
│   ├── models/
│   │   ├── User.js                 ← Auth model (bcrypt pre-save)
│   │   ├── Faculty.js
│   │   ├── Student.js
│   │   ├── EditRequest.js
│   │   ├── EditLog.js              ← Tamper detection log
│   │   └── Announcement.js
│   ├── middleware/
│   │   └── auth.js                 ← JWT verify + requireRole()
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   ├── facultyController.js
│   │   ├── editRequestController.js
│   │   ├── editLogController.js
│   │   └── announcementController.js
│   └── routes/
│       ├── auth.js
│       ├── students.js
│       ├── faculty.js
│       ├── editRequests.js
│       ├── editLogs.js
│       └── announcements.js
├── frontend/
│   ├── index.html                  ← Redirects to login
│   ├── login.html
│   ├── student.html
│   ├── faculty.html
│   ├── admin.html
│   ├── css/style.css               ← Custom design system
│   └── js/utils.js                 ← Shared Auth/API/Toast helpers
└── database/
    └── schema.md                   ← MongoDB schema reference
```

---

## ⚡ Setup (3 steps)

### Prerequisites
- **Node.js** v18+ → https://nodejs.org
- **MongoDB** v6+ (local) → https://www.mongodb.com/try/download/community
  - OR use MongoDB Atlas (free cloud): https://cloud.mongodb.com

### 1 — Configure environment
```bash
# Edit backend/.env
MONGO_URI=mongodb://localhost:27017/academic_tamper_db
# For Atlas: mongodb+srv://user:pass@cluster.mongodb.net/academic_tamper_db
```

### 2 — Install & seed
```bash
cd backend
npm install
node seed.js      # Creates demo users, faculty, students, announcements
```

### 3 — Run
```bash
npm start         # Production
npm run dev       # Development (auto-reload with nodemon)
```

Open **http://localhost:3000** in your browser.

---

## 🔑 Demo Credentials

| Role    | Email                  | Password    |
|---------|------------------------|-------------|
| Admin   | admin@college.edu      | admin123    |
| Faculty | ramesh@college.edu     | faculty123  |
| Faculty | priya@college.edu      | faculty123  |
| Student | arjun@student.edu      | student123  |
| Student | meena@student.edu      | student123  |
| Student | vikram@student.edu     | student123  |
| Student | divya@student.edu      | student123  |

---

## 🔄 System Workflow

```
Login → Role Detected
  │
  ├─ Student  → View profile (read-only) + Download PDF announcements
  │
  ├─ Faculty  → View advisees → Submit edit request
  │                               ↓
  │                          Saved to edit_requests (status: pending)
  │
  └─ Admin    → Review requests → Approve / Reject
                    │
                    ├─ Approve → Student record updated
                    │           → Entry created in edit_logs (tamper log)
                    │
                    └─ Reject  → Request marked rejected (no data change)
```

---

## 📡 API Reference

### Auth
```
POST /api/auth/login          → { token, user }
GET  /api/auth/profile        → requires Bearer token
```

### Students
```
GET  /api/students/profile    → own profile (Student role)
GET  /api/students            → all students (Admin, Faculty)
GET  /api/students/:id        → by ID (Admin, Faculty)
PUT  /api/students/:id        → admin direct edit + auto log (Admin)
```

### Faculty
```
GET  /api/faculty/profile     → own profile (Faculty)
GET  /api/faculty/my-students → advisees (Faculty)
GET  /api/faculty             → all faculty (Admin)
PUT  /api/faculty/:id         → admin edit (Admin)
```

### Edit Requests
```
POST /api/edit-requests              → submit request (Faculty)
GET  /api/edit-requests/my-requests  → own requests (Faculty)
GET  /api/edit-requests              → all requests (Admin)
PUT  /api/edit-requests/:id/approve  → approve + apply + log (Admin)
PUT  /api/edit-requests/:id/reject   → reject (Admin)
```

### Edit Logs
```
GET  /api/edit-logs           → tamper audit log (Admin)
```

### Announcements
```
GET    /api/announcements          → all (any authenticated)
POST   /api/announcements          → create (Faculty, Admin)
DELETE /api/announcements/:id      → delete (Admin)
GET    /api/announcements/:id/pdf  → download PDF (any authenticated)
```

---

## 🗄️ MongoDB Collections

| Collection      | Purpose                           |
|----------------|-----------------------------------|
| `users`         | Authentication for all roles      |
| `faculty`       | Faculty profile linked to user    |
| `students`      | Student records linked to user    |
| `editrequests`  | Pending/resolved change requests  |
| `editlogs`      | Immutable tamper detection audit  |
| `announcements` | Notices from faculty/admin        |

---

## 🔐 Security

- Passwords hashed with **bcryptjs** (salt rounds: 10) via Mongoose pre-save hook
- **JWT** tokens expire in 24h
- All protected routes use `verifyToken` middleware
- Role enforcement via `requireRole(...roles)` middleware
- Faculty can only request edits for their own advisees
- Every approved change is immutably logged in `editlogs`
"# prathu" 
