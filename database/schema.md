# MongoDB Schema Reference
## Academic Data Tamper Detection Platform

---

## Collection: users
```json
{
  "_id": "ObjectId",
  "name": "String (required)",
  "email": "String (required, unique, lowercase)",
  "password": "String (bcrypt hashed)",
  "role": "String (enum: student | faculty | admin)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## Collection: faculty
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId → ref: users (unique)",
  "name": "String (required)",
  "department": "String (required)",
  "email": "String (required)",
  "phone": "String",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## Collection: students
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId → ref: users (unique)",
  "name": "String (required)",
  "registerNumber": "String (required, unique)",
  "department": "String (required)",
  "email": "String (required)",
  "phone": "String",
  "facultyAdvisor": "ObjectId → ref: faculty",
  "cgpa": "Number (0–10)",
  "year": "Number",
  "section": "String",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## Collection: edit_requests
```json
{
  "_id": "ObjectId",
  "facultyId": "ObjectId → ref: faculty (required)",
  "studentId": "ObjectId → ref: students (required)",
  "changedField": "String (required)",
  "oldValue": "String",
  "newValue": "String (required)",
  "editTime": "Date (default: now)",
  "status": "String (enum: pending | approved | rejected, default: pending)",
  "adminNote": "String",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## Collection: edit_logs
```json
{
  "_id": "ObjectId",
  "facultyName": "String (required)",
  "studentName": "String (required)",
  "studentRegister": "String (required)",
  "fieldChanged": "String (required)",
  "oldValue": "String",
  "newValue": "String (required)",
  "editedTime": "Date (default: now)",
  "approvedByAdmin": "String (required)",
  "requestId": "ObjectId → ref: edit_requests",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## Collection: announcements
```json
{
  "_id": "ObjectId",
  "title": "String (required)",
  "message": "String (required)",
  "createdBy": "ObjectId → ref: users (required)",
  "creatorName": "String (required)",
  "creatorRole": "String (enum: faculty | admin)",
  "createdTime": "Date (default: now)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## Indexes
- `users.email` — unique
- `students.registerNumber` — unique
- `students.userId` — unique
- `faculty.userId` — unique
- `edit_requests.facultyId` — index
- `edit_requests.studentId` — index
- `edit_requests.status` — index
- `edit_logs.editedTime` — descending index
- `announcements.createdTime` — descending index

---

## Relationships
```
users (1) ──── (1) faculty
users (1) ──── (1) students
faculty (1) ── (N) students [via facultyAdvisor]
faculty (1) ── (N) edit_requests
students (1) ─ (N) edit_requests
edit_requests (1) ─ (1) edit_logs [on approve]
users (1) ──── (N) announcements
```
