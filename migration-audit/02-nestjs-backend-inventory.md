# 02 - NestJS Backend Inventory (`adotzee_nest`)

## Overview
- **Framework**: NestJS (ESM, TypeScript strict mode)
- **Database**: SQL Server via TypeORM (`mssql`)
- **Authentication**: `@nestjs/jwt`, `@nestjs/passport`, `passport-jwt`, `bcryptjs`
- **Validation & Security**: `class-validator`, `class-transformer`, `helmet`, `@nestjs/throttler`
- **Documentation**: `@nestjs/swagger` (`/swagger`)

## Modules & Files
- `src/auth/` — `AuthModule`, `AuthController`, `AuthService`, `User` entity, `JwtAuthGuard`, `RolesGuard`, `@Roles`
- `src/colleges/` — `CollegesModule`, `CollegesController`, `CollegesService`, `College` entity
- `src/courses/` — `CoursesModule`, `CoursesController`, `CoursesService`, `Course` entity
- `src/addons/` — `AddonsModule`, `AddonsController`, `AddonsService`, `AddonCourse` & `AddonCollege` entities
- `src/leads/` — `LeadsModule`, `LeadsController`, `LeadsService`, `Lead` entity
- `src/reviews/` — `ReviewsModule`, `ReviewsController`, `ReviewsService`, `Review` entity
- `src/blogs/` — `BlogsModule`, `BlogsController`, `BlogsService`, `Blog` entity
- `src/scholarships/` — `ScholarshipsModule`, `ScholarshipsController`, `ScholarshipsService`, `Scholarship` & `ScholarshipEnquiry` entities
- `src/recommendations/` — `RecommendationsModule`, `RecommendationsController`, `RecommendationsService`, `AptitudeCategory`, `AptitudeQuestion`, `AssessmentResult` entities
- `src/search/` — `SearchModule`, `SearchController`, `SearchService`
- `src/email/` — `EmailModule`, `EmailService` (Nodemailer)
- `src/health/` — `HealthController`
- `src/common/` — `BaseEntity`, `ApiResponse`, `PagedResponse`, `PaginationParamsDto`, `AllExceptionsFilter`
