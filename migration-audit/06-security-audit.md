# 06 - Security Audit

## Security Controls Implemented
- **JWT Authentication**: `JwtAuthGuard` + `JwtStrategy` validating issuer, audience, expiration, and signing key.
- **Role-Based Access Control**: `RolesGuard` + `@Roles('Admin')` on all admin-only endpoints.
- **Password Hashing**: `bcryptjs` (10 salt rounds) for registration and login comparison.
- **Rate Limiting**: `@nestjs/throttler` configured globally at 100 requests per 60 seconds.
- **HTTP Security Headers**: `helmet` middleware enabled in `main.ts`.
- **CORS**: Restricted to configured `ALLOWED_ORIGINS` with explicit methods and headers.
- **Input Validation**: Global `ValidationPipe` (`whitelist: true`, `transform: true`) with `class-validator` DTOs.
- **Error Handling**: Global `AllExceptionsFilter` returning standardized `ApiResponse.failResponse` without leaking stack traces.
