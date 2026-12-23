# Student Task Tracker

Full-stack CRUD app: React (Vite) frontend, Node.js + Express REST API, Supabase (PostgreSQL) database, hosted on Vercel.

**Student:** Umme Hani, Roll No. 016, Section 4CS

- Live app: https://umme-hani-task-tracker.vercel.app
- Live API: https://student-task-tracker-api.vercel.app/api/tasks

## Features
- Add, view, edit and delete tasks (with a delete confirmation)
- Mark a task Done / Pending with one click
- Pending task count, filter by status, search by title
- Validation in the browser and on the server; loading and error states

## Run locally
Requires Node.js 20 or newer and a Supabase project.

1. In the Supabase SQL Editor, run `backend/schema.sql`.
2. Backend:
   ```
   cd backend
   copy .env.example .env    # then add your Supabase URL and publishable key
   npm install
   npm start                 # http://localhost:5000
   ```
3. Frontend (second terminal):
   ```
   cd frontend
   copy .env.example .env
   npm install
   npm run dev               # http://localhost:5173
   ```

## API
| Method | URL | Success | Errors |
|---|---|---|---|
| GET | /api/tasks | 200 | 500 |
| GET | /api/tasks/:id | 200 | 404, 500 |
| POST | /api/tasks | 201 | 400, 500 |
| PUT / PATCH | /api/tasks/:id | 200 | 400, 404, 500 |
| DELETE | /api/tasks/:id | 200 | 404, 500 |
