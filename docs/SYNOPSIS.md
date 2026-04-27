# Synopsis

## Project Title

Attendance Management Education System

## Project Category

Management

## Synopsis

Attendance Management Education System is a web-based management system designed to help users manage Attendance Education Learners, Attendance Education Instructors, Attendance Education Course Batches, Attendance Education Assessments, and Attendance Education Fee Ledgers through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the attendance management education system domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Enroll Learner: Enroll Learner for attendance management (education) with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for attendance management (education) with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for attendance management (education) with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Attendance Education Learners
- Attendance Education Instructors
- Attendance Education Course Batches
- Attendance Education Assessments
- Attendance Education Fee Ledgers
- Enroll Learner
- Record Attendance
- Publish Academic Report
- Reports
- Audit Trail

## Technology Stack

- Frontend: HTML + Tailwind
- Backend: .NET C#
- Database: SQLite
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Attendance Education Learners: Attendance Education Learner Code, Attendance Education Learner Name, Attendance Education Category, Education Management Owner, Attendance Education Learner Status, Attendance Education Roll Number, Attendance Education Class / Batch, Attendance Education Guardian Name
- Attendance Education Instructors: Attendance Education Instructor Code, Attendance Education Instructor Name, Attendance Education Category, Education Management Owner, Attendance Education Instructor Status, Attendance Education Employee Number, Attendance Education Subject, Attendance Education Department
- Attendance Education Course Batches: Attendance Education CourseBatch Code, Attendance Education CourseBatch Name, Attendance Education Category, Education Management Owner, Attendance Education CourseBatch Status, Attendance Education Batch Code, Attendance Education Course Name, Attendance Education Schedule
- Attendance Education Assessments: Attendance Education Assessment Code, Attendance Education Assessment Name, Attendance Education Category, Education Management Owner, Attendance Education Assessment Status, Attendance Education Assessment Number, Attendance Education Assessment Type, Attendance Education Marks
- Attendance Education Fee Ledgers: Attendance Education FeeLedger Code, Attendance Education FeeLedger Name, Attendance Education Category, Education Management Owner, Attendance Education FeeLedger Status, Attendance Education Receipt Number, Attendance Education Amount, Attendance Education Payment Status

## Domain Workflows

- Enroll Learner: Verify Admission Details -> Assign Batch -> Collect Documents -> Confirm Enrollment
- Record Attendance: Select Batch -> Mark Present Learners -> Review Absentees -> Save Attendance
- Publish Academic Report: Collect Assessments -> Calculate Result -> Review Performance -> Publish Report

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```
