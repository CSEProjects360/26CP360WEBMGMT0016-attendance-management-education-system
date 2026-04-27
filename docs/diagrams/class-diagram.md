# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class AttendanceEducationLearner {
    +learnerCode
    +name
    +category
    +ownerName
    +status
    +rollNo
  }
  class AttendanceEducationInstructor {
    +instructorCode
    +name
    +category
    +ownerName
    +status
    +employeeNo
  }
  class AttendanceEducationCourseBatch {
    +courseBatchCode
    +name
    +category
    +ownerName
    +status
    +batchCode
  }
  class AttendanceEducationAssessment {
    +assessmentCode
    +name
    +category
    +ownerName
    +status
    +assessmentNo
  }
  class AttendanceEducationFeeLedger {
    +feeLedgerCode
    +name
    +category
    +ownerName
    +status
    +receiptNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  AttendanceEducationLearner --> AttendanceEducationInstructor
  AttendanceEducationLearner --> AttendanceEducationCourseBatch
  AttendanceEducationLearner --> AttendanceEducationAssessment
  AttendanceEducationLearner --> AttendanceEducationFeeLedger
  User --> AuditLog
```
