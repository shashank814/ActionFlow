# ActionFlow

ActionFlow turns unstructured notes, goals, and project briefs into AI-generated action plans and trackable tasks.

## Client setup

1. Open the `client` directory.
2. Install dependencies with `npm install`.
3. Create/update `.env` and set `VITE_API_URL` to the backend API base URL (include `/api`). For local development: `VITE_API_URL=http://localhost:5000/api`.
4. Start the client with `npm run dev`.

## Frontend routes

- `/login` and `/register` — authentication
- `/dashboard` — workspace overview and progress
- `/create-plan` — generate, edit, and save an AI plan
- `/plans` — search and manage saved plans
- `/plans/:id` — plan summary, source notes, action items, and progress
- `/tasks` — all tasks with status filters and inline status updates

## Backend integration

The client uses the existing API endpoints:

- `POST /auth/register`, `POST /auth/login`, `GET /auth/me`
- `POST /ai/extract`
- `POST /plans`, `GET /plans`, `GET /plans/:id`, `DELETE /plans/:id`
- `PATCH /tasks/:id`

The access token is stored in local storage and attached as a Bearer token to protected API requests. A saved token is validated on app startup.
