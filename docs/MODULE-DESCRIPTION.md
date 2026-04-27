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
