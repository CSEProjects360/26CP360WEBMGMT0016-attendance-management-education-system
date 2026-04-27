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
