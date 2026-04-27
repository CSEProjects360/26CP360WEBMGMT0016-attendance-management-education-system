window.PROJECT_CONFIG = {
  "projectName": "attendance-management-education-system",
  "displayName": "Attendance Management (Education)",
  "shortDescription": "Attendance Management (Education) for education management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready attendance management (education) generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Academic Admin",
    "Teacher",
    "Student Coordinator",
    "Account Clerk"
  ],
  "useCases": [
    "Manage attendance education learners for Attendance Management (Education)",
    "Track attendance education instructors and operational ownership",
    "Run enroll learner workflow",
    "Generate attendance education reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "split-console",
  "visualIdentity": {
    "icon": "GraduationCap",
    "heroTitle": "Attendance Management (Education) Workspace",
    "heroSubtitle": "Attendance Management (Education) workspace for attendance education learners, attendance education instructors, attendance education course batches, attendance education assessments, guided workflows, reports, and audit history.",
    "vectorTitle": "Attendance Management (Education) vector dashboard",
    "vectorMotifs": [
      "Attendance Education Learners",
      "Attendance Education Instructors",
      "Attendance Education Course Batches",
      "Attendance Education Assessments",
      "Attendance Education Fee Ledgers"
    ],
    "badge": "Academic Major Project",
    "vectorStyle": "education-workflow"
  },
  "sidebarGroups": [
    {
      "group": "Academic Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "GraduationCap",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Attendance Education Learners",
          "icon": "UsersRound",
          "route": "/attendance-education-learners",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Attendance Education Instructors",
          "icon": "UserRoundCheck",
          "route": "/attendance-education-instructors",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Attendance Education Course Batches",
          "icon": "BookOpen",
          "route": "/attendance-education-course-batches",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Attendance Education Assessments",
          "icon": "ClipboardCheck",
          "route": "/attendance-education-assessments",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Attendance Education Fee Ledgers",
          "icon": "Receipt",
          "route": "/attendance-education-fee-ledgers",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Enroll Learner",
          "icon": "ClipboardCheck",
          "route": "/attendance-education-workflows/enroll-learner",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Record Attendance",
          "icon": "ClipboardCheck",
          "route": "/attendance-education-workflows/record-attendance",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Publish Academic Report",
          "icon": "ClipboardCheck",
          "route": "/attendance-education-workflows/publish-academic-report",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "FileBarChart",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "AttendanceEducationLearner",
      "plural": "Attendance Education Learners",
      "route": "/attendance-education-learners",
      "icon": "UsersRound",
      "fields": [
        {
          "name": "learnerCode",
          "label": "Attendance Education Learner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Attendance Education Learner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Attendance Education Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Attendance Education Learner Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "rollNo",
          "label": "Attendance Education Roll Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "className",
          "label": "Attendance Education Class / Batch",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guardianName",
          "label": "Attendance Education Guardian Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Attendance Education Learners",
        "createAction": "Add Attendance Education Learner",
        "intro": "Attendance Management (Education) uses attendance education learners to handle attendance education operations with domain-specific tracking.",
        "searchPlaceholder": "Search attendance education learners by code, name, category, owner, or status...",
        "emptyState": "No attendance education learners have been added yet.",
        "successMessage": "Attendance Education Learner saved successfully.",
        "validationMessage": "Please enter valid attendance education learners details."
      },
      "seed": [
        {
          "learnerCode": "AEL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Attendance Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "rollNo": "AEL-2026-0001",
          "className": "Class 8-A",
          "guardianName": "Aarav Sharma",
          "title": "Attendance Education Semester Enrollment File"
        },
        {
          "learnerCode": "AEL-2026-0002",
          "name": "Diya Patel",
          "category": "Attendance Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "rollNo": "AEL-2026-0002",
          "className": "Class 9-B",
          "guardianName": "Diya Patel",
          "title": "Attendance Education Scholarship Review List"
        },
        {
          "learnerCode": "AEL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Attendance Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "rollNo": "AEL-2026-0003",
          "className": "Batch 2026",
          "guardianName": "Rohan Mehta",
          "title": "Attendance Education Certificate Issue Queue"
        },
        {
          "learnerCode": "AEL-2026-0004",
          "name": "Ananya Rao",
          "category": "Attendance Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "rollNo": "AEL-2026-0004",
          "className": "Grade 10-C",
          "guardianName": "Ananya Rao",
          "title": "Attendance Education Class 10 Science Batch"
        },
        {
          "learnerCode": "AEL-2026-0005",
          "name": "Kabir Singh",
          "category": "Attendance Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "rollNo": "AEL-2026-0005",
          "className": "Class 8-A",
          "guardianName": "Kabir Singh",
          "title": "Attendance Education Semester Enrollment File"
        },
        {
          "learnerCode": "AEL-2026-0006",
          "name": "Isha Nair",
          "category": "Attendance Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "rollNo": "AEL-2026-0006",
          "className": "Class 9-B",
          "guardianName": "Isha Nair",
          "title": "Attendance Education Scholarship Review List"
        },
        {
          "learnerCode": "AEL-2026-0007",
          "name": "Arjun Verma",
          "category": "Attendance Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "rollNo": "AEL-2026-0007",
          "className": "Batch 2026",
          "guardianName": "Arjun Verma",
          "title": "Attendance Education Certificate Issue Queue"
        },
        {
          "learnerCode": "AEL-2026-0008",
          "name": "Meera Iyer",
          "category": "Attendance Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "rollNo": "AEL-2026-0008",
          "className": "Grade 10-C",
          "guardianName": "Meera Iyer",
          "title": "Attendance Education Class 10 Science Batch"
        },
        {
          "learnerCode": "AEL-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Attendance Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "rollNo": "AEL-2026-0009",
          "className": "Class 8-A",
          "guardianName": "Vivaan Joshi",
          "title": "Attendance Education Semester Enrollment File"
        },
        {
          "learnerCode": "AEL-2026-0010",
          "name": "Sara Khan",
          "category": "Attendance Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "rollNo": "AEL-2026-0010",
          "className": "Class 9-B",
          "guardianName": "Sara Khan",
          "title": "Attendance Education Scholarship Review List"
        }
      ]
    },
    {
      "name": "AttendanceEducationInstructor",
      "plural": "Attendance Education Instructors",
      "route": "/attendance-education-instructors",
      "icon": "UserRoundCheck",
      "fields": [
        {
          "name": "instructorCode",
          "label": "Attendance Education Instructor Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Attendance Education Instructor Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Attendance Education Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Attendance Education Instructor Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "employeeNo",
          "label": "Attendance Education Employee Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "subject",
          "label": "Attendance Education Subject",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "Attendance Education Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Attendance Education Instructors",
        "createAction": "Manage Attendance Education Instructor",
        "intro": "Attendance Management (Education) uses attendance education instructors to handle attendance education operations with domain-specific tracking.",
        "searchPlaceholder": "Search attendance education instructors by code, name, category, owner, or status...",
        "emptyState": "No attendance education instructors have been added yet.",
        "successMessage": "Attendance Education Instructor saved successfully.",
        "validationMessage": "Please enter valid attendance education instructors details."
      },
      "seed": [
        {
          "instructorCode": "AEI-2026-0001",
          "name": "Aarav Sharma",
          "category": "Attendance Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "employeeNo": "AEI-2026-0001",
          "subject": "Northstar Operations Attendance Education Instructor",
          "department": "Attendance Operations",
          "title": "Attendance Education Semester Enrollment File"
        },
        {
          "instructorCode": "AEI-2026-0002",
          "name": "Diya Patel",
          "category": "Attendance Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "employeeNo": "AEI-2026-0002",
          "subject": "Greenfield Services Attendance Education Instructor",
          "department": "Attendance Service",
          "title": "Attendance Education Scholarship Review List"
        },
        {
          "instructorCode": "AEI-2026-0003",
          "name": "Rohan Mehta",
          "category": "Attendance Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "employeeNo": "AEI-2026-0003",
          "subject": "BluePeak Solutions Attendance Education Instructor",
          "department": "Attendance Review",
          "title": "Attendance Education Certificate Issue Queue"
        },
        {
          "instructorCode": "AEI-2026-0004",
          "name": "Ananya Rao",
          "category": "Attendance Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "employeeNo": "AEI-2026-0004",
          "subject": "MetroCare Group Attendance Education Instructor",
          "department": "Attendance Support",
          "title": "Attendance Education Class 10 Science Batch"
        },
        {
          "instructorCode": "AEI-2026-0005",
          "name": "Kabir Singh",
          "category": "Attendance Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "employeeNo": "AEI-2026-0005",
          "subject": "Sunrise Associates Attendance Education Instructor",
          "department": "Attendance Operations",
          "title": "Attendance Education Semester Enrollment File"
        },
        {
          "instructorCode": "AEI-2026-0006",
          "name": "Isha Nair",
          "category": "Attendance Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "employeeNo": "AEI-2026-0006",
          "subject": "Vertex Admin Office Attendance Education Instructor",
          "department": "Attendance Service",
          "title": "Attendance Education Scholarship Review List"
        }
      ]
    },
    {
      "name": "AttendanceEducationCourseBatch",
      "plural": "Attendance Education Course Batches",
      "route": "/attendance-education-course-batches",
      "icon": "BookOpen",
      "fields": [
        {
          "name": "courseBatchCode",
          "label": "Attendance Education CourseBatch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Attendance Education CourseBatch Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Attendance Education Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Attendance Education CourseBatch Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "batchCode",
          "label": "Attendance Education Batch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "courseName",
          "label": "Attendance Education Course Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "schedule",
          "label": "Attendance Education Schedule",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Attendance Education Course Batches",
        "createAction": "Manage Attendance Education CourseBatch",
        "intro": "Attendance Management (Education) uses attendance education course batches to handle attendance education operations with domain-specific tracking.",
        "searchPlaceholder": "Search attendance education course batches by code, name, category, owner, or status...",
        "emptyState": "No attendance education course batches have been added yet.",
        "successMessage": "Attendance Education Course Batch saved successfully.",
        "validationMessage": "Please enter valid attendance education course batches details."
      },
      "seed": [
        {
          "courseBatchCode": "AECB-2026-0001",
          "name": "Class 8-A",
          "category": "Attendance Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "batchCode": "AECB-2026-0001",
          "courseName": "Aarav Sharma",
          "schedule": "Northstar Operations Attendance Education Course Batche 1",
          "title": "Attendance Education Semester Enrollment File"
        },
        {
          "courseBatchCode": "AECB-2026-0002",
          "name": "Class 9-B",
          "category": "Attendance Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "batchCode": "AECB-2026-0002",
          "courseName": "Diya Patel",
          "schedule": "Greenfield Services Attendance Education Course Batche 2",
          "title": "Attendance Education Scholarship Review List"
        },
        {
          "courseBatchCode": "AECB-2026-0003",
          "name": "Batch 2026",
          "category": "Attendance Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "batchCode": "AECB-2026-0003",
          "courseName": "Rohan Mehta",
          "schedule": "BluePeak Solutions Attendance Education Course Batche 3",
          "title": "Attendance Education Certificate Issue Queue"
        },
        {
          "courseBatchCode": "AECB-2026-0004",
          "name": "Grade 10-C",
          "category": "Attendance Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "batchCode": "AECB-2026-0004",
          "courseName": "Ananya Rao",
          "schedule": "MetroCare Group Attendance Education Course Batche 4",
          "title": "Attendance Education Class 10 Science Batch"
        },
        {
          "courseBatchCode": "AECB-2026-0005",
          "name": "Class 8-A",
          "category": "Attendance Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "batchCode": "AECB-2026-0005",
          "courseName": "Kabir Singh",
          "schedule": "Sunrise Associates Attendance Education Course Batche 5",
          "title": "Attendance Education Semester Enrollment File"
        },
        {
          "courseBatchCode": "AECB-2026-0006",
          "name": "Class 9-B",
          "category": "Attendance Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "batchCode": "AECB-2026-0006",
          "courseName": "Isha Nair",
          "schedule": "Vertex Admin Office Attendance Education Course Batche 6",
          "title": "Attendance Education Scholarship Review List"
        }
      ]
    },
    {
      "name": "AttendanceEducationAssessment",
      "plural": "Attendance Education Assessments",
      "route": "/attendance-education-assessments",
      "icon": "ClipboardCheck",
      "fields": [
        {
          "name": "assessmentCode",
          "label": "Attendance Education Assessment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Attendance Education Assessment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Attendance Education Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Attendance Education Assessment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "assessmentNo",
          "label": "Attendance Education Assessment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "assessmentType",
          "label": "Attendance Education Assessment Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "marks",
          "label": "Attendance Education Marks",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Attendance Education Assessments",
        "createAction": "Manage Attendance Education Assessment",
        "intro": "Attendance Management (Education) uses attendance education assessments to handle attendance education operations with domain-specific tracking.",
        "searchPlaceholder": "Search attendance education assessments by code, name, category, owner, or status...",
        "emptyState": "No attendance education assessments have been added yet.",
        "successMessage": "Attendance Education Assessment saved successfully.",
        "validationMessage": "Please enter valid attendance education assessments details."
      },
      "seed": [
        {
          "assessmentCode": "AEA-2026-0001",
          "name": "Aarav Sharma",
          "category": "Attendance Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "assessmentNo": "AEA-2026-0001",
          "assessmentType": "Attendance Operations",
          "marks": "Northstar Operations Attendance Education Assessment 1",
          "title": "Attendance Education Semester Enrollment File"
        },
        {
          "assessmentCode": "AEA-2026-0002",
          "name": "Diya Patel",
          "category": "Attendance Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "assessmentNo": "AEA-2026-0002",
          "assessmentType": "Attendance Service",
          "marks": "Greenfield Services Attendance Education Assessment 2",
          "title": "Attendance Education Scholarship Review List"
        },
        {
          "assessmentCode": "AEA-2026-0003",
          "name": "Rohan Mehta",
          "category": "Attendance Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "assessmentNo": "AEA-2026-0003",
          "assessmentType": "Attendance Review",
          "marks": "BluePeak Solutions Attendance Education Assessment 3",
          "title": "Attendance Education Certificate Issue Queue"
        },
        {
          "assessmentCode": "AEA-2026-0004",
          "name": "Ananya Rao",
          "category": "Attendance Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "assessmentNo": "AEA-2026-0004",
          "assessmentType": "Attendance Support",
          "marks": "MetroCare Group Attendance Education Assessment 4",
          "title": "Attendance Education Class 10 Science Batch"
        },
        {
          "assessmentCode": "AEA-2026-0005",
          "name": "Kabir Singh",
          "category": "Attendance Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "assessmentNo": "AEA-2026-0005",
          "assessmentType": "Attendance Operations",
          "marks": "Sunrise Associates Attendance Education Assessment 5",
          "title": "Attendance Education Semester Enrollment File"
        },
        {
          "assessmentCode": "AEA-2026-0006",
          "name": "Isha Nair",
          "category": "Attendance Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "assessmentNo": "AEA-2026-0006",
          "assessmentType": "Attendance Service",
          "marks": "Vertex Admin Office Attendance Education Assessment 6",
          "title": "Attendance Education Scholarship Review List"
        }
      ]
    },
    {
      "name": "AttendanceEducationFeeLedger",
      "plural": "Attendance Education Fee Ledgers",
      "route": "/attendance-education-fee-ledgers",
      "icon": "Receipt",
      "fields": [
        {
          "name": "feeLedgerCode",
          "label": "Attendance Education FeeLedger Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Attendance Education FeeLedger Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Attendance Education Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Attendance Education FeeLedger Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "receiptNo",
          "label": "Attendance Education Receipt Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Attendance Education Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Attendance Education Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Attendance Education Fee Ledgers",
        "createAction": "Manage Attendance Education FeeLedger",
        "intro": "Attendance Management (Education) uses attendance education fee ledgers to handle attendance education operations with domain-specific tracking.",
        "searchPlaceholder": "Search attendance education fee ledgers by code, name, category, owner, or status...",
        "emptyState": "No attendance education fee ledgers have been added yet.",
        "successMessage": "Attendance Education Fee Ledger saved successfully.",
        "validationMessage": "Please enter valid attendance education fee ledgers details."
      },
      "seed": [
        {
          "feeLedgerCode": "AEFL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Attendance Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "receiptNo": "AEFL-2026-0001",
          "amount": 1250,
          "paymentStatus": "Active",
          "title": "Attendance Education Semester Enrollment File"
        },
        {
          "feeLedgerCode": "AEFL-2026-0002",
          "name": "Diya Patel",
          "category": "Attendance Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "receiptNo": "AEFL-2026-0002",
          "amount": 2500,
          "paymentStatus": "Pending Review",
          "title": "Attendance Education Scholarship Review List"
        },
        {
          "feeLedgerCode": "AEFL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Attendance Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "receiptNo": "AEFL-2026-0003",
          "amount": 3750,
          "paymentStatus": "Approved",
          "title": "Attendance Education Certificate Issue Queue"
        },
        {
          "feeLedgerCode": "AEFL-2026-0004",
          "name": "Ananya Rao",
          "category": "Attendance Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "receiptNo": "AEFL-2026-0004",
          "amount": 5000,
          "paymentStatus": "In Progress",
          "title": "Attendance Education Class 10 Science Batch"
        },
        {
          "feeLedgerCode": "AEFL-2026-0005",
          "name": "Kabir Singh",
          "category": "Attendance Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "receiptNo": "AEFL-2026-0005",
          "amount": 6250,
          "paymentStatus": "Closed",
          "title": "Attendance Education Semester Enrollment File"
        },
        {
          "feeLedgerCode": "AEFL-2026-0006",
          "name": "Isha Nair",
          "category": "Attendance Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "receiptNo": "AEFL-2026-0006",
          "amount": 7500,
          "paymentStatus": "Escalated",
          "title": "Attendance Education Scholarship Review List"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "EnrollLearner",
      "label": "Enroll Learner",
      "description": "Enroll Learner for attendance management (education) with clear steps, ownership, and audit-ready status updates.",
      "route": "/attendance-education-workflows/enroll-learner",
      "steps": [
        "Verify Admission Details",
        "Assign Batch",
        "Collect Documents",
        "Confirm Enrollment"
      ],
      "actions": [
        "Verify Admission Details",
        "Assign Batch",
        "Collect Documents",
        "Confirm Enrollment"
      ],
      "serviceMethod": "enrollLearner",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RecordAttendance",
      "label": "Record Attendance",
      "description": "Record Attendance for attendance management (education) with clear steps, ownership, and audit-ready status updates.",
      "route": "/attendance-education-workflows/record-attendance",
      "steps": [
        "Select Batch",
        "Mark Present Learners",
        "Review Absentees",
        "Save Attendance"
      ],
      "actions": [
        "Select Batch",
        "Mark Present Learners",
        "Review Absentees",
        "Save Attendance"
      ],
      "serviceMethod": "recordAttendance",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "PublishAcademicReport",
      "label": "Publish Academic Report",
      "description": "Publish Academic Report for attendance management (education) with clear steps, ownership, and audit-ready status updates.",
      "route": "/attendance-education-workflows/publish-academic-report",
      "steps": [
        "Collect Assessments",
        "Calculate Result",
        "Review Performance",
        "Publish Report"
      ],
      "actions": [
        "Collect Assessments",
        "Calculate Result",
        "Review Performance",
        "Publish Report"
      ],
      "serviceMethod": "publishAcademicReport",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "education-attendance-education",
    "sidebarTitle": "Attendance Management (Education) for education management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "attendance-management-education-system",
    "displayName": "Attendance Management (Education)",
    "domain": "education-attendance-education",
    "designTemplateId": "education-split-console",
    "designTemplateName": "Attendance Management (Education) Split Console",
    "style": "education-major-project",
    "styleDescription": "Attendance Management (Education) layout with education-workflow visuals and domain-specific controls.",
    "colors": {
      "primary": "#2563eb",
      "accent": "#f59e0b",
      "background": "#f8fafc",
      "surface": "#ffffff",
      "muted": "#dbeafe",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "education-workflow",
    "vectorFamily": "education-attendance-education",
    "illustration": {
      "title": "Attendance Management (Education) visual",
      "motifs": [
        "Attendance Education Learners",
        "Attendance Education Instructors",
        "Attendance Education Course Batches",
        "Attendance Education Assessments"
      ]
    },
    "sidebarVariant": "split-console",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "split-console"
    }
  },
  "dashboardTitle": "Attendance Management (Education) Command Center",
  "dashboardIntro": "Attendance Management (Education) shows attendance education learners, attendance education instructors, attendance education course batches, attendance education assessments, workflows, alerts, and reports.",
  "workflowPanelTitle": "Attendance Management (Education) Workflow Board",
  "tableSearchPlaceholder": "Search attendance education learners, attendance education instructors, attendance education course batches...",
  "emptyState": "No attendance education learners found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "GraduationCap",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/attendance-education-learners",
      "label": "Attendance Education Learners",
      "icon": "UsersRound",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/attendance-education-instructors",
      "label": "Attendance Education Instructors",
      "icon": "UserRoundCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/attendance-education-course-batches",
      "label": "Attendance Education Course Batches",
      "icon": "BookOpen",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/attendance-education-assessments",
      "label": "Attendance Education Assessments",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/attendance-education-fee-ledgers",
      "label": "Attendance Education Fee Ledgers",
      "icon": "Receipt",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/attendance-education-workflows/enroll-learner",
      "label": "Enroll Learner",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/attendance-education-workflows/record-attendance",
      "label": "Record Attendance",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/attendance-education-workflows/publish-academic-report",
      "label": "Publish Academic Report",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "FileBarChart",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:AttendanceEducationLearner",
      "title": "Total Learners",
      "helper": "count metric from AttendanceEducationLearner",
      "sourceEntity": "AttendanceEducationLearner",
      "metric": "count",
      "value": "30"
    },
    {
      "key": "domain:AttendanceEducationInstructor",
      "title": "Active Instructors",
      "helper": "pendingCount metric from AttendanceEducationInstructor",
      "sourceEntity": "AttendanceEducationInstructor",
      "metric": "pendingCount",
      "value": "21"
    },
    {
      "key": "domain:AttendanceEducationCourseBatch",
      "title": "Open Assessments",
      "helper": "sumValue metric from AttendanceEducationCourseBatch",
      "sourceEntity": "AttendanceEducationCourseBatch",
      "metric": "sumValue",
      "value": "21"
    },
    {
      "key": "domain:AttendanceEducationAssessment",
      "title": "Pending Fees",
      "helper": "todayCount metric from AttendanceEducationAssessment",
      "sourceEntity": "AttendanceEducationAssessment",
      "metric": "todayCount",
      "value": "45"
    }
  ],
  "domainModules": [
    {
      "title": "Attendance Education Learners",
      "description": "Attendance Education Learners module with Attendance Education Learner Code, Attendance Education Learner Name, Attendance Education Category, Education Management Owner.",
      "metric": "38",
      "tone": "blue"
    },
    {
      "title": "Attendance Education Instructors",
      "description": "Attendance Education Instructors module with Attendance Education Instructor Code, Attendance Education Instructor Name, Attendance Education Category, Education Management Owner.",
      "metric": "20",
      "tone": "emerald"
    },
    {
      "title": "Attendance Education Course Batches",
      "description": "Attendance Education Course Batches module with Attendance Education CourseBatch Code, Attendance Education CourseBatch Name, Attendance Education Category, Education Management Owner.",
      "metric": "20",
      "tone": "amber"
    },
    {
      "title": "Attendance Education Assessments",
      "description": "Attendance Education Assessments module with Attendance Education Assessment Code, Attendance Education Assessment Name, Attendance Education Category, Education Management Owner.",
      "metric": "15",
      "tone": "rose"
    },
    {
      "title": "Attendance Education Fee Ledgers",
      "description": "Attendance Education Fee Ledgers module with Attendance Education FeeLedger Code, Attendance Education FeeLedger Name, Attendance Education Category, Education Management Owner.",
      "metric": "20",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Verify Admission Details",
    "Assign Batch",
    "Collect Documents",
    "Confirm Enrollment"
  ],
  "quickActions": [
    "Enroll Learner",
    "Record Attendance",
    "Publish Academic Report"
  ],
  "insightPanels": [
    {
      "title": "Enroll Learner",
      "value": "18",
      "description": "Enroll Learner for attendance management (education) with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Record Attendance",
      "value": "22",
      "description": "Record Attendance for attendance management (education) with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Publish Academic Report",
      "value": "11",
      "description": "Publish Academic Report for attendance management (education) with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "learnerCode",
      "label": "Attendance Education Learner Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Attendance Education Learner Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Attendance Education Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Education Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Attendance Education Learner Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "rollNo",
      "label": "Attendance Education Roll Number",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "className",
      "label": "Attendance Education Class / Batch",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "guardianName",
      "label": "Attendance Education Guardian Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "AttendanceEducationLearner",
    "title": "Attendance Education Learners",
    "route": "/attendance-education-learners",
    "createAction": "Add Attendance Education Learner",
    "intro": "Attendance Management (Education) uses attendance education learners to handle attendance education operations with domain-specific tracking.",
    "searchPlaceholder": "Search attendance education learners by code, name, category, owner, or status...",
    "emptyState": "No attendance education learners have been added yet.",
    "fields": [
      {
        "name": "learnerCode",
        "label": "Attendance Education Learner Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Attendance Education Learner Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Attendance Education Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Education Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Attendance Education Learner Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "rollNo",
        "label": "Attendance Education Roll Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "className",
        "label": "Attendance Education Class / Batch",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "guardianName",
        "label": "Attendance Education Guardian Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "learnerCode",
        "label": "Attendance Education Learner Code"
      },
      {
        "key": "name",
        "label": "Attendance Education Learner Name"
      },
      {
        "key": "category",
        "label": "Attendance Education Category"
      },
      {
        "key": "ownerName",
        "label": "Education Management Owner"
      },
      {
        "key": "status",
        "label": "Attendance Education Learner Status"
      },
      {
        "key": "rollNo",
        "label": "Attendance Education Roll Number"
      },
      {
        "key": "className",
        "label": "Attendance Education Class / Batch"
      },
      {
        "key": "guardianName",
        "label": "Attendance Education Guardian Name"
      }
    ]
  },
  "transactionPage": {
    "entityName": "AttendanceEducationInstructor",
    "title": "Attendance Education Instructors",
    "route": "/attendance-education-instructors",
    "createAction": "Manage Attendance Education Instructor",
    "intro": "Attendance Management (Education) uses attendance education instructors to handle attendance education operations with domain-specific tracking.",
    "searchPlaceholder": "Search attendance education instructors by code, name, category, owner, or status...",
    "emptyState": "No attendance education instructors have been added yet.",
    "fields": [
      {
        "name": "instructorCode",
        "label": "Attendance Education Instructor Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Attendance Education Instructor Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Attendance Education Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Education Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Attendance Education Instructor Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "employeeNo",
        "label": "Attendance Education Employee Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "subject",
        "label": "Attendance Education Subject",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "department",
        "label": "Attendance Education Department",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "instructorCode",
        "label": "Attendance Education Instructor Code"
      },
      {
        "key": "name",
        "label": "Attendance Education Instructor Name"
      },
      {
        "key": "category",
        "label": "Attendance Education Category"
      },
      {
        "key": "ownerName",
        "label": "Education Management Owner"
      },
      {
        "key": "status",
        "label": "Attendance Education Instructor Status"
      },
      {
        "key": "employeeNo",
        "label": "Attendance Education Employee Number"
      },
      {
        "key": "subject",
        "label": "Attendance Education Subject"
      },
      {
        "key": "department",
        "label": "Attendance Education Department"
      }
    ]
  },
  "entityPages": {
    "AttendanceEducationLearner": {
      "entityName": "AttendanceEducationLearner",
      "title": "Attendance Education Learners",
      "route": "/attendance-education-learners",
      "createAction": "Add Attendance Education Learner",
      "intro": "Attendance Management (Education) uses attendance education learners to handle attendance education operations with domain-specific tracking.",
      "searchPlaceholder": "Search attendance education learners by code, name, category, owner, or status...",
      "emptyState": "No attendance education learners have been added yet.",
      "fields": [
        {
          "name": "learnerCode",
          "label": "Attendance Education Learner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Attendance Education Learner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Attendance Education Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Attendance Education Learner Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "rollNo",
          "label": "Attendance Education Roll Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "className",
          "label": "Attendance Education Class / Batch",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guardianName",
          "label": "Attendance Education Guardian Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "learnerCode",
          "label": "Attendance Education Learner Code"
        },
        {
          "key": "name",
          "label": "Attendance Education Learner Name"
        },
        {
          "key": "category",
          "label": "Attendance Education Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Attendance Education Learner Status"
        },
        {
          "key": "rollNo",
          "label": "Attendance Education Roll Number"
        },
        {
          "key": "className",
          "label": "Attendance Education Class / Batch"
        },
        {
          "key": "guardianName",
          "label": "Attendance Education Guardian Name"
        }
      ]
    },
    "AttendanceEducationInstructor": {
      "entityName": "AttendanceEducationInstructor",
      "title": "Attendance Education Instructors",
      "route": "/attendance-education-instructors",
      "createAction": "Manage Attendance Education Instructor",
      "intro": "Attendance Management (Education) uses attendance education instructors to handle attendance education operations with domain-specific tracking.",
      "searchPlaceholder": "Search attendance education instructors by code, name, category, owner, or status...",
      "emptyState": "No attendance education instructors have been added yet.",
      "fields": [
        {
          "name": "instructorCode",
          "label": "Attendance Education Instructor Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Attendance Education Instructor Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Attendance Education Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Attendance Education Instructor Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "employeeNo",
          "label": "Attendance Education Employee Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "subject",
          "label": "Attendance Education Subject",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "Attendance Education Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "instructorCode",
          "label": "Attendance Education Instructor Code"
        },
        {
          "key": "name",
          "label": "Attendance Education Instructor Name"
        },
        {
          "key": "category",
          "label": "Attendance Education Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Attendance Education Instructor Status"
        },
        {
          "key": "employeeNo",
          "label": "Attendance Education Employee Number"
        },
        {
          "key": "subject",
          "label": "Attendance Education Subject"
        },
        {
          "key": "department",
          "label": "Attendance Education Department"
        }
      ]
    },
    "AttendanceEducationCourseBatch": {
      "entityName": "AttendanceEducationCourseBatch",
      "title": "Attendance Education Course Batches",
      "route": "/attendance-education-course-batches",
      "createAction": "Manage Attendance Education CourseBatch",
      "intro": "Attendance Management (Education) uses attendance education course batches to handle attendance education operations with domain-specific tracking.",
      "searchPlaceholder": "Search attendance education course batches by code, name, category, owner, or status...",
      "emptyState": "No attendance education course batches have been added yet.",
      "fields": [
        {
          "name": "courseBatchCode",
          "label": "Attendance Education CourseBatch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Attendance Education CourseBatch Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Attendance Education Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Attendance Education CourseBatch Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "batchCode",
          "label": "Attendance Education Batch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "courseName",
          "label": "Attendance Education Course Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "schedule",
          "label": "Attendance Education Schedule",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "courseBatchCode",
          "label": "Attendance Education CourseBatch Code"
        },
        {
          "key": "name",
          "label": "Attendance Education CourseBatch Name"
        },
        {
          "key": "category",
          "label": "Attendance Education Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Attendance Education CourseBatch Status"
        },
        {
          "key": "batchCode",
          "label": "Attendance Education Batch Code"
        },
        {
          "key": "courseName",
          "label": "Attendance Education Course Name"
        },
        {
          "key": "schedule",
          "label": "Attendance Education Schedule"
        }
      ]
    },
    "AttendanceEducationAssessment": {
      "entityName": "AttendanceEducationAssessment",
      "title": "Attendance Education Assessments",
      "route": "/attendance-education-assessments",
      "createAction": "Manage Attendance Education Assessment",
      "intro": "Attendance Management (Education) uses attendance education assessments to handle attendance education operations with domain-specific tracking.",
      "searchPlaceholder": "Search attendance education assessments by code, name, category, owner, or status...",
      "emptyState": "No attendance education assessments have been added yet.",
      "fields": [
        {
          "name": "assessmentCode",
          "label": "Attendance Education Assessment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Attendance Education Assessment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Attendance Education Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Attendance Education Assessment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "assessmentNo",
          "label": "Attendance Education Assessment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "assessmentType",
          "label": "Attendance Education Assessment Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "marks",
          "label": "Attendance Education Marks",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "assessmentCode",
          "label": "Attendance Education Assessment Code"
        },
        {
          "key": "name",
          "label": "Attendance Education Assessment Name"
        },
        {
          "key": "category",
          "label": "Attendance Education Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Attendance Education Assessment Status"
        },
        {
          "key": "assessmentNo",
          "label": "Attendance Education Assessment Number"
        },
        {
          "key": "assessmentType",
          "label": "Attendance Education Assessment Type"
        },
        {
          "key": "marks",
          "label": "Attendance Education Marks"
        }
      ]
    },
    "AttendanceEducationFeeLedger": {
      "entityName": "AttendanceEducationFeeLedger",
      "title": "Attendance Education Fee Ledgers",
      "route": "/attendance-education-fee-ledgers",
      "createAction": "Manage Attendance Education FeeLedger",
      "intro": "Attendance Management (Education) uses attendance education fee ledgers to handle attendance education operations with domain-specific tracking.",
      "searchPlaceholder": "Search attendance education fee ledgers by code, name, category, owner, or status...",
      "emptyState": "No attendance education fee ledgers have been added yet.",
      "fields": [
        {
          "name": "feeLedgerCode",
          "label": "Attendance Education FeeLedger Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Attendance Education FeeLedger Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Attendance Education Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Attendance Education FeeLedger Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "receiptNo",
          "label": "Attendance Education Receipt Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Attendance Education Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Attendance Education Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "feeLedgerCode",
          "label": "Attendance Education FeeLedger Code"
        },
        {
          "key": "name",
          "label": "Attendance Education FeeLedger Name"
        },
        {
          "key": "category",
          "label": "Attendance Education Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Attendance Education FeeLedger Status"
        },
        {
          "key": "receiptNo",
          "label": "Attendance Education Receipt Number"
        },
        {
          "key": "amount",
          "label": "Attendance Education Amount"
        },
        {
          "key": "paymentStatus",
          "label": "Attendance Education Payment Status"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready attendance management (education) generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage attendance education learners for Attendance Management (Education), Track attendance education instructors and operational ownership, Run enroll learner workflow, Generate attendance education reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Attendance Management (Education) domain modelling, Education Management CRUD and dashboard design, Attendance Education workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Attendance Management (Education) needs a focused system for attendance education learners, attendance education instructors, attendance education course batches, attendance education assessments, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Attendance Management (Education) domain modelling",
      "Education Management CRUD and dashboard design",
      "Attendance Education workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
