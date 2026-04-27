# API Documentation

The backend exposes REST APIs for Attendance Management Education System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/AttendanceEducationLearner` | List Attendance Education Learners |
| POST | `/api/domain/AttendanceEducationLearner` | Create Attendance Education Learners entry |
| GET | `/api/domain/AttendanceEducationInstructor` | List Attendance Education Instructors |
| POST | `/api/domain/AttendanceEducationInstructor` | Create Attendance Education Instructors entry |
| GET | `/api/domain/AttendanceEducationCourseBatch` | List Attendance Education Course Batches |
| POST | `/api/domain/AttendanceEducationCourseBatch` | Create Attendance Education Course Batches entry |
| GET | `/api/domain/AttendanceEducationAssessment` | List Attendance Education Assessments |
| POST | `/api/domain/AttendanceEducationAssessment` | Create Attendance Education Assessments entry |
| GET | `/api/domain/AttendanceEducationFeeLedger` | List Attendance Education Fee Ledgers |
| POST | `/api/domain/AttendanceEducationFeeLedger` | Create Attendance Education Fee Ledgers entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
