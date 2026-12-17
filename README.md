# Build a Complete E-Learning Platform with AI

Starter project for **Faisal Codes AI** long video #7:
*Build a Complete E-Learning Platform with AI (Full Tutorial) | Next.js, Laravel & MERN*.

A working e-learning platform a teacher can actually run: stop running
classes from WhatsApp groups and spreadsheets, and give every student a
course, a progress bar and a quiz score.

## What it does

- **Courses & lessons** — create courses, add lessons in order (move them
  up/down), and publish or unpublish a course; students can only enrol in
  published courses.
- **Student enrolment** — sign a student up, enrol them in a published
  course (duplicates are blocked), and see their "my courses" list.
- **Lesson player & progress** — open a lesson, mark it complete, and the
  per-course progress bar and percentage update instantly.
- **Quiz** — one multiple-choice quiz per course with instant scoring on
  the server; correct answers are never sent to the browser.
- **Instructor dashboard** — students per course, completion rates,
  quiz attempts and average scores, plus recent enrolments.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 — demo data (3 published courses plus 1 draft,
15 lessons, 6 students, 9 enrolments with lesson progress, and a quiz per
course) is seeded automatically on first run into `data/db.json`. Delete
that file to reset the demo.

Production build:

```bash
npm run build
npm start
```

## How it is built

- Next.js (App Router) + React, plain CSS — no UI library to learn.
- API routes under `app/api/` (`courses`, `lessons`, `students`,
  `enrolments`, `progress`, `quizzes`, `quiz/submit`, `stats`) with full
  create / read / update / delete where it makes sense.
- Data lives in `data/db.json` via `lib/store.js`, so it runs with zero
  setup. For production, swap that one module for Prisma + PostgreSQL,
  MongoDB (MERN) or a Laravel API — the screens and routes stay the same.
- Deploy it on Vercel in minutes; use a real database there, because a
  JSON file does not persist on serverless hosting.

## Ideas to extend it

- Real login with student/instructor roles, video hosting per lesson,
  payments before enrolment, certificates on 100% completion, and
  email/WhatsApp reminders for students who stop halfway.

Built by Faisal Ayaz Solangi — Coding Solution 24.
YouTube: https://www.youtube.com/@faisalcodesai ·
GitHub: https://github.com/faisalayazsolangi66 ·
Website: https://www.codingsolution24.com
