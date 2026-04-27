# Attendance Management Education System Project Report

Generated on 2026-04-27.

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


---

# Abstract

Attendance Management Education System is developed to simplify and digitize the daily operations of a attendance management education system management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Attendance Education Learners, Attendance Education Instructors, Attendance Education Course Batches, Attendance Education Assessments, and Attendance Education Fee Ledgers with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses HTML + Tailwind to provide a clean student-friendly dashboard, while the backend uses .NET C# to expose REST APIs documented through Swagger. SQLite stores structured data such as Attendance Education Learners, Attendance Education Instructors, Attendance Education Course Batches, Attendance Education Assessments, and Attendance Education Fee Ledgers and configured domain workflows.

The project includes seed data based on domain records with code, title, description, and status, staff users and administrators, and Enroll Learner, Record Attendance, Publish Academic Report. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the attendance management education system domain often manage Attendance Education Learners, Attendance Education Instructors, Attendance Education Course Batches, Attendance Education Assessments, and Attendance Education Fee Ledgers using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Attendance Education Learners takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Enroll Learner and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Attendance Management Education System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Attendance Education Learners, Attendance Education Instructors, Attendance Education Course Batches, Attendance Education Assessments, and Attendance Education Fee Ledgers in a structured and reliable way.


---

# Objectives

The main objective of Attendance Management Education System is to build a complete and easy-to-understand management system for the attendance management education system domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Attendance Education Learners, Attendance Education Instructors, Attendance Education Course Batches, Attendance Education Assessments, and Attendance Education Fee Ledgers using CRUD operations.
- Store all project data in SQLite.
- Provide dashboard statistics such as Total Learners, Active Instructors, Open Assessments, and Pending Fees.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using .NET C#.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Attendance Management Education System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Attendance Management Education System.
- The system shall allow users to create, view, update, and delete Attendance Education Learners, Attendance Education Instructors, Attendance Education Course Batches, Attendance Education Assessments, and Attendance Education Fee Ledgers.
- The system shall support searching and filtering Attendance Education Learners.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- SQLite, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: HTML + Tailwind
- Backend framework: .NET C#
- Database: SQLite
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Attendance Management Education System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Attendance Education Learners, Attendance Education Instructors, Attendance Education Course Batches, Attendance Education Assessments, and Attendance Education Fee Ledgers statistics, insight panels, and domain workflow status.
- Attendance Education Learners: Manages attendance education learners with attendance education learner code, attendance education learner name, attendance education category, education management owner, attendance education learner status, attendance education roll number, attendance education class / batch, attendance education guardian name.
- Attendance Education Instructors: Manages attendance education instructors with attendance education instructor code, attendance education instructor name, attendance education category, education management owner, attendance education instructor status, attendance education employee number, attendance education subject, attendance education department.
- Attendance Education Course Batches: Manages attendance education course batches with attendance education coursebatch code, attendance education coursebatch name, attendance education category, education management owner, attendance education coursebatch status, attendance education batch code, attendance education course name, attendance education schedule.
- Attendance Education Assessments: Manages attendance education assessments with attendance education assessment code, attendance education assessment name, attendance education category, education management owner, attendance education assessment status, attendance education assessment number, attendance education assessment type, attendance education marks.
- Attendance Education Fee Ledgers: Manages attendance education fee ledgers with attendance education feeledger code, attendance education feeledger name, attendance education category, education management owner, attendance education feeledger status, attendance education receipt number, attendance education amount, attendance education payment status.
- Enroll Learner: Supports workflow steps such as Verify Admission Details, Assign Batch, Collect Documents, Confirm Enrollment.
- Record Attendance: Supports workflow steps such as Select Batch, Mark Present Learners, Review Absentees, Save Attendance.
- Publish Academic Report: Supports workflow steps such as Collect Assessments, Calculate Result, Review Performance, Publish Report.
- Reports: Provides summary views for Attendance Education Learners, Attendance Education Instructors, Attendance Education Course Batches, Attendance Education Assessments, and Attendance Education Fee Ledgers and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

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

## Dashboard Statistics

- Total Learners
- Active Instructors
- Open Assessments
- Pending Fees

## Unique Domain Features

- Enroll Learner: Enroll Learner for attendance management (education) with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for attendance management (education) with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for attendance management (education) with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Enroll Learner, Record Attendance, Publish Academic Report


---

# ER Diagram

This ER diagram describes the main database relationships for Attendance Management Education System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Attendance Education Learners, Attendance Education Instructors, Attendance Education Course Batches, Attendance Education Assessments, Attendance Education Fee Ledgers. Key fields include Attendance Education Learners with Attendance Education Learner Code, Attendance Education Learner Name, Attendance Education Category, Education Management Owner, Attendance Education Learner Status, Attendance Education Roll Number, Attendance Education Class / Batch, Attendance Education Guardian Name; Attendance Education Instructors with Attendance Education Instructor Code, Attendance Education Instructor Name, Attendance Education Category, Education Management Owner, Attendance Education Instructor Status, Attendance Education Employee Number, Attendance Education Subject, Attendance Education Department; Attendance Education Course Batches with Attendance Education CourseBatch Code, Attendance Education CourseBatch Name, Attendance Education Category, Education Management Owner, Attendance Education CourseBatch Status, Attendance Education Batch Code, Attendance Education Course Name, Attendance Education Schedule; Attendance Education Assessments with Attendance Education Assessment Code, Attendance Education Assessment Name, Attendance Education Category, Education Management Owner, Attendance Education Assessment Status, Attendance Education Assessment Number, Attendance Education Assessment Type, Attendance Education Marks; Attendance Education Fee Ledgers with Attendance Education FeeLedger Code, Attendance Education FeeLedger Name, Attendance Education Category, Education Management Owner, Attendance Education FeeLedger Status, Attendance Education Receipt Number, Attendance Education Amount, Attendance Education Payment Status.

## Entity Field Summary

- Attendance Education Learners: Attendance Education Learner Code, Attendance Education Learner Name, Attendance Education Category, Education Management Owner, Attendance Education Learner Status, Attendance Education Roll Number, Attendance Education Class / Batch, Attendance Education Guardian Name
- Attendance Education Instructors: Attendance Education Instructor Code, Attendance Education Instructor Name, Attendance Education Category, Education Management Owner, Attendance Education Instructor Status, Attendance Education Employee Number, Attendance Education Subject, Attendance Education Department
- Attendance Education Course Batches: Attendance Education CourseBatch Code, Attendance Education CourseBatch Name, Attendance Education Category, Education Management Owner, Attendance Education CourseBatch Status, Attendance Education Batch Code, Attendance Education Course Name, Attendance Education Schedule
- Attendance Education Assessments: Attendance Education Assessment Code, Attendance Education Assessment Name, Attendance Education Category, Education Management Owner, Attendance Education Assessment Status, Attendance Education Assessment Number, Attendance Education Assessment Type, Attendance Education Marks
- Attendance Education Fee Ledgers: Attendance Education FeeLedger Code, Attendance Education FeeLedger Name, Attendance Education Category, Education Management Owner, Attendance Education FeeLedger Status, Attendance Education Receipt Number, Attendance Education Amount, Attendance Education Payment Status


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Attendance Education Learners]
  ManageWorkflow[Run Enroll Learner]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as SQLite

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Attendance Education Learners
  UI->>API: POST /api/domain/AttendanceEducationLearner
  API->>DB: Save AttendanceEducationLearner
  API-->>UI: Created response
```


---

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


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Total Learners, Active Instructors, Open Assessments, and Pending Fees are shown |
| TC-004 | Create AttendanceEducationLearner | Open Attendance Education Learners page and submit valid form | New AttendanceEducationLearner entry is created |
| TC-005 | Edit record | Update an existing Attendance Education Learners item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Attendance Education Learners | Search by domain fields | Matching Attendance Education Learners are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents domain records with code, title, description, and status, staff users and administrators, and Enroll Learner, Record Attendance, Publish Academic Report.


---

# Future Scope

Attendance Management Education System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for SQLite.
- Add approval workflows for important Enroll Learner actions.

## Domain-Specific Enhancements

- Enroll Learner: Enroll Learner for attendance management (education) with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for attendance management (education) with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for attendance management (education) with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Attendance Management Education System provides a complete full-stack management project for the attendance management education system domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Attendance Management Education System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

