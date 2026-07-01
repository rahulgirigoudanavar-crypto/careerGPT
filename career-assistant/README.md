# AI Career Assistant — Spring Boot Backend Scaffold

Full project scaffolding for all 16 modules described in the plan, wired end-to-end
(controller → service → repository → entity) with stubbed AI calls so it runs
without any API key. Swap in a real LLM provider later without touching controllers.

## Stack

- Java 17, Spring Boot 3.3.2
- Spring Web, Spring Data JPA, PostgreSQL
- Spring Security + JWT (jjwt)
- Lombok
- Maven

## Run it

1. **Start Postgres** (or point `application.yml` at your own instance):
   ```bash
   docker compose up -d
   ```

2. **Build & run**:
   ```bash
   mvn spring-boot:run
   ```
   App starts on `http://localhost:8080`. Tables are auto-created via
   `spring.jpa.hibernate.ddl-auto: update`.

3. **Register a user**:
   ```bash
   curl -X POST http://localhost:8080/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"fullName":"Jane Doe","email":"jane@example.com","password":"secret123"}'
   ```
   Copy the returned `token` and send it as `Authorization: Bearer <token>` on
   every other endpoint (all routes except `/api/auth/**` require it).

## What's real vs. stubbed

| Layer | Status |
|---|---|
| Entities, repositories, DB schema (15 tables) | Fully implemented |
| JWT auth (register/login, filter, password hashing) | Fully implemented |
| REST endpoints for all 16 modules | Implemented, wired to real repositories where data is persisted |
| AI-generated content (chat, notes, quizzes, resume analysis, cover letters, roadmaps, interview Q&A) | **Stubbed** — `StubAiService` returns placeholder text so you can test the API contract today |
| File storage (S3), resume parsing, PDF/DOCX generation | Not implemented — marked with `// TODO` in `ResumeController` |
| Job save/apply persistence, job matching logic | Not implemented — marked with `// TODO` in `JobController` |

## Wiring a real AI provider

`AiService` is an interface; `StubAiService` is the current implementation.
To go live:

1. Create `OpenAiService implements AiService` in `service/`, using
   `WebClient` (already a dependency) to call `https://api.openai.com/v1/chat/completions`.
2. Set `app.ai.provider: openai` and `OPENAI_API_KEY` env var in `application.yml`.
3. Mark `StubAiService` with `@ConditionalOnProperty(name = "app.ai.provider", havingValue = "stub", matchIfMissing = true)`
   and the new class with `@ConditionalOnProperty(name = "app.ai.provider", havingValue = "openai")` so Spring
   picks the right bean.

## Module → endpoint map

| # | Module | Base path |
|---|---|---|
| 1 | AI Chat Assistant | `POST /api/chat` |
| 2 | AI Job Recommendation | `/api/jobs/*` |
| 3 | AI Notes Generator | `/api/notes/*` |
| 4 | AI Mock Interviews | `/api/mock-interviews/*` |
| 5 | Coding Mock | `/api/coding/*` |
| 6/7 | Resume Builder / Analyzer | `/api/resume/*` |
| 8 | Cover Letter Generator | `POST /api/cover-letter/generate` |
| 9 | Roadmap Generator | `/api/roadmap/*` |
| 10 | Daily AI Study Planner | `POST /api/study-planner/generate` |
| 11 | AI Quiz Generator | `POST /api/quiz/generate` |
| 12 | AI Flashcards | `POST /api/flashcards/generate` |
| 13 | AI Project Generator | `POST /api/project-generator/generate` |
| 14 | Company-wise Interview Prep | `/api/companies/*` |
| 15 | Salary Predictor | `POST /api/salary/predict` |
| 16 | Learning Dashboard | `GET /api/dashboard/progress` |

## Project layout

```
src/main/java/com/careerassistant/
  config/       SecurityConfig
  security/     JwtUtil, JwtAuthFilter, AppUserDetailsService
  entity/       15 JPA entities (Users, Skills, Resumes, JobRecommendations, ...)
  repository/   Spring Data JPA repositories, one per entity
  service/      AiService (interface) + StubAiService, AuthService
  controller/   16 REST controllers, one per module
  dto/          Request/response DTOs
```

## Notes / known gaps

- This was scaffolded without a live Maven Central connection in the build
  environment, so it has **not been compiled in CI here** — dependencies
  are standard Spring Boot 3.3.x starters and the code was reviewed by hand,
  but run `mvn compile` yourself as a first step to catch anything environment-specific.
- No pagination on list endpoints yet.
- No global `@ControllerAdvice` exception handler yet — `AuthService` throws
  plain `IllegalArgumentException` on bad login/duplicate email; add a handler
  to map that to a proper 4xx JSON response.
- CORS is wide open (`*`) for local dev — lock down `SecurityConfig.corsConfigurationSource()`
  before deploying.
