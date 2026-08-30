# Learning Management System

A role-based learning management system built with Next.js and a Strapi API. Students can enroll in courses, complete lessons, track progress, and take quizzes. Instructors and content managers create learning content, while administrators manage users and roles.

## Features

- Public course catalogue and course details
- Student enrollment and dashboard
- Ordered lessons with completion tracking and locked lessons
- Course progress percentages and instructor progress views
- Backend-verified quiz submission, scoring, and answer review
- Instructor course, lesson, and quiz management
- Blog workflow with draft and published statuses
- Admin statistics, user management, and role management
- Role-aware navigation and protected dashboard routes
- Next.js API proxy for authenticated Strapi requests

## Roles

| Role | Access |
| --- | --- |
| Student | Enroll, complete lessons, take quizzes, view results |
| Instructor | Manage assigned courses, lessons, quizzes, and student progress |
| Content manager | Manage courses, learning content, blogs, and progress |
| Admin | Manage users and roles, courses, blogs, statistics, and progress |

The frontend adapts its navigation and routes to the current role. Backend policies/controllers must also enforce authorization; hiding a navigation item is not a security boundary.

## Architecture and data flow

```text
Browser -> Next.js UI -> /api/backend/* proxy -> Strapi API on Railway -> database
Browser <- Next.js UI <- JSON response <- Strapi API on Railway <- database
```

For example, lesson completion works as follows:

1. `src/components/lesson-player.tsx` sends `POST /lessons/:lessonId/complete`.
2. The browser request goes through the Next.js `/api/backend` proxy.
3. The proxy attaches the authentication token and forwards the request to Strapi.
4. Strapi verifies the user and persists completion for the student and course.
5. The lesson player updates its state and refreshes the page.

Server-side API requests use `NEXT_PUBLIC_API_URL`; browser requests use the local proxy so the auth token remains in the session flow.

## Progress tracking

Progress is persisted by the backend. The course page reads completed lesson IDs, completed lesson count, total lesson count, and percentage.

```text
percentage = round((completed lessons / total lessons) * 100)
```

Relevant files:

- `src/components/lesson-player.tsx` — submits completion and updates the lesson UI.
- `src/app/dashboard/my-courses/[courseId]/page.tsx` — loads progress and controls lesson/quiz availability.
- `src/lib/api/progress.ts` — retrieves student progress for dashboards and management views.

## Quiz grading

The quiz player sends selected answers to `POST /quizzes/:quizId/submit`. The backend compares submitted answers with the correct answers stored for the quiz and returns the score and answer review.

```text
percentage = round((score / total questions) * 100)
```

The quiz UI and submission flow are in `src/components/quiz-player.tsx`. Scores should be calculated and verified by the backend rather than trusted from browser input.

## Blog workflow

Content managers and administrators can create posts as `draft` or `published`. Drafts remain in the management interface and are excluded from the public blog. Publishing a post makes it publicly available. The management UI is in `src/components/blog-manager.tsx`.

## Getting started

### Requirements

- Node.js 20 or newer
- A running Strapi backend

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Create `.env.local` with:

```env
NEXT_PUBLIC_API_URL=http://localhost:1337/api
```

Replace this value with the deployed Strapi API URL when using a remote backend.

## Available scripts

```bash
npm run dev       # Start the development server
npm run build     # Create a production build
npm run start     # Start the production server
npm run lint      # Run ESLint
npm run typecheck # Run TypeScript checks
```

## Deployment

### Frontend — Vercel

1. Import this repository into Vercel.
2. Use the default Next.js build settings.
3. Add the production environment variable:

   ```env
   NEXT_PUBLIC_API_URL=https://<railway-strapi-domain>/api
   ```

4. Redeploy after changing environment variables.

### Backend — Railway

Deploy the Strapi backend as a separate Railway service. Configure its database connection, application keys, JWT settings, and allowed frontend origin through Railway environment variables.

Never commit database passwords, JWT secrets, Strapi application keys, or other private credentials. The frontend only needs the public API URL; private backend secrets remain on Railway.

## Project structure

```text
src/
├── app/              Next.js routes and dashboard pages
├── components/       Reusable UI and feature components
├── lib/api/          Strapi API clients and response normalization
├── lib/auth/         Login, signup, session, and cookie handling
├── lib/permissions/  Frontend role checks and role labels
└── types/            Shared TypeScript domain types
```

## Walkthrough

The project walkthrough covers student enrollment, lessons, progress, quizzes, instructor content creation, blog draft-to-publish flow, admin role management, frontend-to-Strapi data flow, backend authorization, and deployment configuration.

Add the final screen-recording link here:

```text
Video walkthrough: <link>
```
