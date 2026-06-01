# Blogging Platform — Backend

Quick start:

1. Copy `.env.example` to `.env` and update values.
2. Install dependencies: `npm install` inside `backend`.
3. Run dev server: `npm run dev` (requires `nodemon`).

API endpoints are mounted under `/api`:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/posts` (pagination + search)
- `POST /api/posts` (auth)
- `GET /api/posts/:id`
- `PUT /api/posts/:id` (auth, owner)
- `DELETE /api/posts/:id` (auth, owner)
- `POST /api/posts/:postId/comments` (auth)
