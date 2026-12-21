# 03 - Feature-by-Feature Migration Comparison

| Feature / Controller | .NET Source | NestJS Target | Status | Notes |
|---|---|---|---|---|
| Auth & Users (`api/auth`) | `AuthController.cs` | `src/auth/auth.controller.ts` | COMPLETE | Login, register, admin CRUD, toggle-block, BCrypt + JWT |
| Colleges (`api/colleges`) | `CollegesController.cs` | `src/colleges/colleges.controller.ts` | COMPLETE | Paged, unpaginated, reorder, CRUD |
| Courses (`api/courses`) | `CoursesController.cs` | `src/courses/courses.controller.ts` | COMPLETE | Paged, reorder, filter, stats, addons, CRUD |
| Addons (`api/addons`) | `AddonsController.cs` | `src/addons/addons.controller.ts` | COMPLETE | Paged, reorder, by-course, colleges, CRUD |
| Leads (`api/leads`) | `LeadsController.cs` | `src/leads/leads.controller.ts` | COMPLETE | CRUD, status update, full dashboard stats & breakdowns |
| Reviews (`api/reviews`) | `ReviewsController.cs` | `src/reviews/reviews.controller.ts` | COMPLETE | Public submit/featured/approved + Admin endpoints |
| Blogs (`api/blogs`) | `BlogsController.cs` | `src/blogs/blogs.controller.ts` | COMPLETE | Public list/featured/trending/slug/related/like + Admin CRUD |
| Scholarships (`api/scholarships`) | `ScholarshipsController.cs` | `src/scholarships/scholarships.controller.ts` | COMPLETE | Active scholarships + apply enquiry |
| Recommendations (`api/recommendations`) | `RecommendationsController.cs` | `src/recommendations/recommendations.controller.ts` | COMPLETE | Semantic keyword expansion + weighted scoring |
| Search (`api/search`) | `SearchController.cs` | `src/search/search.controller.ts` | COMPLETE | Global search across courses, colleges, addons, blogs |
| Health (`api/health`) | `HealthController.cs` | `src/health/health.controller.ts` | COMPLETE | SQL Server `SELECT 1` connectivity check |
| Email Service | `SmtpEmailService.cs` | `src/email/email.service.ts` | COMPLETE | Nodemailer transporter ready for SMTP env vars |
