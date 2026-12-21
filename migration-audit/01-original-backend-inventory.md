# 01 - Original .NET Backend Inventory (`Adotzee-Backend`)

## Overview
- **Framework**: .NET 10 (`net10.0`), ASP.NET Core Web API
- **Database**: SQL Server via Entity Framework Core 9.0.7 (`AppDbContext`)
- **Authentication**: JWT Bearer (`JwtBearerDefaults.AuthenticationScheme`) + BCrypt (`BCrypt.Net-Next`)
- **Documentation**: Swashbuckle / Swagger (`/swagger`)
- **Rate Limiting**: FixedWindowLimiter (100 requests/minute per IP)

## Controllers & Endpoints
1. **AuthController** (`api/auth`): `POST login`, `POST register`, `GET /` (Admin), `GET {id}` (Admin), `DELETE {id}` (Admin), `PATCH toggle-block/{id}` (Admin)
2. **CollegesController** (`api/colleges`): `GET /`, `GET all`, `PUT reorder` (Admin), `GET {id}`, `POST /` (Admin), `PUT /` (Admin), `DELETE {id}` (Admin)
3. **CoursesController** (`api/courses`): `GET /`, `PUT reorder` (Admin), `GET {id}`, `POST /` (Admin), `PUT /` (Admin), `DELETE {id}` (Admin), `GET filter`, `GET stats`, `GET {id}/addons`
4. **AddonsController** (`api/addons`): `GET /`, `PUT reorder` (Admin), `GET {id}`, `POST /` (Admin), `PUT {id}` (Admin), `DELETE {id}` (Admin), `GET {id}/colleges`, `GET by-course/{courseId}`
5. **LeadsController** (`api/leads`): `GET /`, `GET {id}`, `POST /`, `PUT /`, `DELETE {id}`, `PATCH {id}/status/{status}`, `GET stats`, `GET source-breakdown`, `GET status-breakdown`, `GET monthly-trend`
6. **ReviewsController** (`api/reviews`): `POST /`, `GET featured`, `GET /`, `GET admin` (Auth), `GET admin/{id}` (Auth), `PUT admin/{id}/status` (Auth), `PUT admin/{id}/feature` (Auth), `DELETE admin/{id}` (Auth)
7. **BlogsController** (`api/blogs`): `GET /`, `GET featured`, `GET trending`, `GET categories`, `GET slug/{slug}`, `GET related/{slug}`, `POST {id}/like`, `GET admin` (Auth), `GET admin/{id}` (Auth), `POST admin` (Auth), `PUT admin/{id}` (Auth), `DELETE admin/{id}` (Auth)
8. **ScholarshipsController** (`api/scholarships`): `GET active`, `POST apply`
9. **RecommendationsController** (`api/recommendations`): `POST /` (with `RecommendationScoringHelper`)
10. **SearchController** (`api/search`): `GET /?q=`
11. **HealthController** (`api/health`): `GET /` (plus `/health`)
