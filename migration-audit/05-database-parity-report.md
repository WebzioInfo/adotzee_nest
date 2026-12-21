# 05 - Database Parity Report

## Schema & Entity Mapping
All 13 EF Core `DbSet` tables from `AppDbContext.cs` are mapped in TypeORM (`mssql`) with exact PascalCase table and column names:
- `Users`, `Colleges`, `Courses`, `AddonCourses`, `AddonColleges`, `Leads`, `Reviews`, `Blogs`, `Scholarships`, `ScholarshipEnquiries`, `AptitudeCategories`, `AptitudeQuestions`, `AssessmentResults`.

## Data Integrity & Safety
- `synchronize: false` is enforced in `AppModule` so TypeORM never drops or alters existing production tables/columns.
- Soft-delete (`IsDeleted = false`) is preserved across all queries and delete operations.
- Audit timestamps (`CreatedAt`, `UpdatedAt`) are mapped via `BaseEntity`.
