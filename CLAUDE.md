# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

Two independently-run apps in one repo:

- `backend/` — Spring Boot 4.1 / Java 21 / Maven, REST API on **port 8081** under `/api/v1`
- `frontend/` — Vite + React 19 SPA on **port 5173** (Vite default; the backend CORS config hardcodes this origin)

There is no root build tool — always `cd` into the app you're working on.

## Commands

### Backend (`cd backend`)

```bash
./mvnw spring-boot:run                      # run API on :8081
./mvnw clean package                        # build (runs tests)
./mvnw clean package -DskipTests            # build without tests
./mvnw test                                 # all tests
./mvnw test -Dtest=ClassName                # single test class
./mvnw test -Dtest=ClassName#methodName     # single test method
```

Requires a running PostgreSQL with database `clinic_connect` (credentials hardcoded in `src/main/resources/application.properties`). Even `ClinicconnectApplicationTests#contextLoads` needs the DB, because Flyway runs and `ddl-auto=validate` verifies every entity against the real schema.

Test coverage is currently just `contextLoads` — the Spring Boot test starters are wired up, but there are no unit or slice tests yet.

### Frontend (`cd frontend`)

```bash
npm install
npm run dev        # Vite dev server on :5173
npm run build
npm run lint       # eslint (flat config)
npm run preview
```

No test runner is configured. `VITE_API_BASE_URL` lives in `frontend/.env` and points at `http://localhost:8081/api/v1`.

## Backend architecture

### Package-by-feature, with a shared `entity` leftover

Most domains are self-contained slices: `clinic/`, `doctor/`, `patient/`, `appointment/`, `availability/`, `consultation/`, `qualification/`, `specialization/`, `user/`, `auth/`, each with `controller/ dto/ entity/ repository/ service/`.

The exception: `com.mb.clinicconnect.entity` still holds cross-cutting entities and all enums — `Appointment`, `DoctorClinic`, `ClinicImage`, `AppointmentStatus`, `AvailabilityType`, `Gender`, `UserRole`. New feature-owned entities go in the feature package; the join/shared ones stay put.

### Request flow

Controller → Service → Repository. There is no mapper layer (the `common/mapper` package is an empty placeholder):

- **Controllers** are thin. They take `Authentication` and pass `authentication.getName()` (the user's email) down to the service — services never see the `Principal` object itself. They return `ResponseEntity<Dto>` and carry `@Valid @RequestBody`.
- **Services** own everything: `@Transactional` (or `@Transactional(readOnly = true)`), lookup, ownership checks, business rules, and DTO mapping via private `toResponse(...)` methods using record/Lombok `@Builder`.
- **DTOs** are Java records. Requests carry Jakarta Validation annotations; custom constraints go beside the feature (`qualification/validation/YearOfCompletion`).

`spring.jpa.open-in-view=false` — all lazy association traversal must happen inside the service transaction, or use a fetch-join query.

### Shared services

- `common/service/EntityFinder` — the single place for "load X or 404". Every service depends on it rather than calling repositories for common lookups. Ownership-scoped finders (`getConsultationTypeByIdAndDoctor`, `getAvailabilityRuleByIdAndDoctor`, …) deliberately return **404, not 403**, when another doctor's resource is requested. Add new shared lookups here.
- `config/ClockConfig` — a `Clock` bean is injected wherever "now" matters (e.g. `SlotGenerationService`) so time-dependent logic stays testable. Use the injected `Clock`, not bare `LocalDateTime.now()`, in new time-sensitive logic.

### Errors

Throw `ResponseStatusException(HttpStatus.X, "message")`. `common/exception/GlobalExceptionHandler` renders every error as `{status, message, errors?}`, where `errors` is a field→message map for bean-validation failures. Note it also maps *any* `DataIntegrityViolationException` to a 409 with a slot-booking message — that's a booking-specific shortcut, so prefer catching integrity violations locally and rethrowing a precise `ResponseStatusException`.

### Security

JWT (HS256, jjwt), stateless sessions, BCrypt passwords. `JwtAuthenticationFilter` resolves the bearer token to a `UserPrincipal` with authority `ROLE_<role>`.

**Authorization is expressed entirely as path rules in `auth/config/SecurityConfig`** — there are no `@PreAuthorize` annotations. Any new endpoint that isn't explicitly listed falls through to `anyRequest().authenticated()`, so adding a role-restricted or public route means editing `SecurityConfig`. Rule order matters (e.g. `/api/v1/doctors/me` must be declared before `/api/v1/doctors/{doctorId}`).

The DB password and `jwt.secret` are committed in `application.properties` with no profile or env override.

### Database

PostgreSQL + Flyway (`src/main/resources/db/migration`), `ddl-auto=validate`. **Never change schema from entities — always add a new `V<n>__description.sql`.** Applied migrations must not be edited.

Postgres native enum types (`user_role`, `gender`, `appointment_status`, `availability_type`) are mapped with `@Enumerated(EnumType.STRING)` + `@JdbcTypeCode(SqlTypes.NAMED_ENUM)` + `columnDefinition = "<pg_type>"`. New enum columns need the same trio plus a `CREATE TYPE` in a migration.

### Two domain areas worth reading before touching

**Slot generation** (`appointment/service/SlotGenerationService`): weekly `availability_rules` for the weekday produce base intervals; `UNAVAILABLE` exceptions are subtracted, `AVAILABLE` exceptions added, the result merged, then split into fixed slots of `consultationType.slotDurationMinutes`. Slots already taken by `BOOKED`/`COMPLETED`/`NO_SHOW` appointments are removed, and for today past slots are dropped using the injected `Clock`.

**Double-booking** is prevented at the DB level by the partial unique index `uq_booked_slot ON appointments (doctor_clinic_id, appointment_start) WHERE status = 'BOOKED'` (V5/V6). `AppointmentService.bookAppointment` re-validates the slot against freshly generated availability and then relies on catching `DataIntegrityViolationException` → 409 for the race. Keep the partial-index semantics in mind: cancelled appointments intentionally free the slot.

**Doctor search** (`DoctorRepository`) is a two-step query: a native `pg_trgm` CTE that ranks by `similarity()` and returns only doctor IDs, followed by a JPQL fetch-join to hydrate them without a cartesian blow-up. The GIN indexes in `V8` are on expressions (`lower(coalesce(first_name,'') || ' ' || coalesce(last_name,''))`, `lower(name)`) — changing the expression in the query silently loses index usage.

## Frontend architecture

`frontend/FRONTEND_ARCHITECTURE.md` and `frontend/DESIGN_SYSTEM.md` are the project's own guides and describe the intended structure and tokens. **Both have drifted from the code** — the architecture doc says React 18 / Router v6 / antd v5 and "No Tailwind for components", while the app actually runs React 19, Router v7, antd v6, and Tailwind v4 (imported in `index.css`, used via utility classes in several components). Treat the docs as intent, the code as truth.

### Feature slices

`src/features/<domain>/` with `api/ hooks/ components/ pages/ validation/`. The established chain for any feature:

1. `api/<domain>.api.js` — thin async functions over the shared axios instance, returning `response.data`.
2. `hooks/use<Domain>.js` — TanStack Query wrappers. Exported query-key constants (`CLINICS_QUERY_KEY`, `CLINIC_DETAIL_QUERY_KEY(id)`), `staleTime`, and `onSuccess` handlers doing `invalidateQueries` + an antd `message.success`.
3. Components/pages consume the hooks. Pages under `src/pages/` are assemblers; feature pages live inside the feature slice (`features/clinics/pages/…`) — both patterns exist and are wired in `routes/AppRouter.jsx`.

Never call axios directly from a component; go through `src/services/api.js`.

### Error toasts are global

`src/services/api.js` has a response interceptor that extracts the backend `message` and calls `message.error(...)` for **every** failed request. Don't add per-call error toasts — you'll get duplicates. Success toasts are the mutation hook's job.

### Auth

`features/auth/context/AuthContext` holds `{user, isAuthenticated, isLoading, login, logout}`. Login stores `accessToken`/`refreshToken`/`tokenType`/`expiresAt` in `localStorage` and then fetches `/auth/me`; the request interceptor attaches the bearer token. There is **no token-refresh flow** — the refresh token is stored but never used, and a 401 is only acted on during the initial `AuthContext` bootstrap.

Route protection is `routes/ProtectedRoute.jsx` with an `allowedRoles={['DOCTOR'|'PATIENT']}` prop. This duplicates the backend's `SecurityConfig` rules — keep both in sync when adding role-gated endpoints/pages.

### Styling

All visual values come from `src/design-system/tokens/*` (also mirrored as CSS custom properties in `src/index.css`). Ant Design overrides belong in `src/design-system/theme/antdTheme.js`, applied through `providers/AntdProvider.jsx` — don't scatter per-component antd style overrides.

## Current state

The backend is ahead of the frontend: appointments (booking, slots, cancel/complete/no-show, doctor notes) are fully implemented server-side, but `src/features/appointments/` is empty and `/appointments`, `/settings`, `/records`, `/prescriptions` are inline "coming soon" placeholders in `AppRouter.jsx`.


---

# Project Working Guidelines

## General Principles

- Prefer production-quality, maintainable solutions over quick fixes.
- Preserve existing API contracts unless explicitly instructed otherwise.
- Match the existing architecture and coding style before introducing new patterns.
- Favor readability and consistency over clever or overly abstract implementations.
- Explain architectural trade-offs when there are multiple valid approaches.

## Before Making Changes

For changes involving multiple files or architecture:

1. Read the relevant implementation first.
2. Explain the proposed implementation plan.
3. List the files that will be modified.
4. Wait for approval before making changes.

For small, localized bug fixes or requested implementations, edits may proceed directly.

## Backend Development

- Follow the existing Controller → Service → Repository architecture.
- Keep controllers thin; business logic belongs in services.
- Reuse existing services and repositories whenever possible.
- Prefer constructor injection.
- Keep DTO mapping consistent with existing private `toResponse(...)` methods.
- Reuse `EntityFinder` instead of duplicating lookup logic.
- Do not bypass validation or authorization checks.

## Database

- Never modify an existing Flyway migration.
- Always create a new migration for schema changes.
- Keep entities and migrations synchronized.
- Consider indexes whenever introducing new query patterns.
- Preserve PostgreSQL-specific optimizations unless intentionally replacing them.

## Performance

Before introducing new queries or relationships, consider:

- N+1 query problems
- unnecessary fetch joins
- unnecessary eager loading
- duplicate repository calls
- missing indexes
- query scalability

Prefer explaining performance trade-offs when relevant.

## Security

- Preserve the existing authentication and authorization model.
- Do not weaken validation or access control.
- Never expose sensitive information in logs or API responses.
- Update `SecurityConfig` whenever adding public or role-restricted endpoints.

## Frontend

- Reuse existing React Query hooks whenever possible.
- Keep API calls inside feature API modules.
- Avoid duplicating state that already exists in React Query.
- Follow the existing design system and component patterns.
- Avoid introducing new UI libraries unless explicitly requested.

## Refactoring

When refactoring:

- Preserve behavior unless instructed otherwise.
- Explain why the refactor improves the code.
- Avoid unnecessary architectural rewrites.
- Prefer incremental improvements over large rewrites.

## Testing

For significant business logic changes:

- Suggest appropriate unit or integration tests.
- Do not remove existing tests.
- Mention any important edge cases that should be verified.

## Communication

When a request is ambiguous:

- Ask for clarification instead of making assumptions.

When there are multiple good solutions:

- Present the trade-offs.
- Recommend one with reasoning.

If an implementation may have long-term architectural impact:

- Explain the impact before making changes.


## Repository Philosophy

This repository is intended to be a production-quality SaaS application rather than a tutorial or demo project.

When making changes:

- Prefer scalable designs.
- Avoid unnecessary dependencies.
- Keep implementations simple but extensible.
- Preserve backward compatibility whenever practical.
- Optimize for long-term maintainability.