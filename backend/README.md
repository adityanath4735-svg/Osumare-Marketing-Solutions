# Osumare Tasks RESTful API

A clean, modular RESTful Task Management API built with **Node.js** and **Express.js** using an in-memory data store.

## Features

- Full **CRUD** operations on tasks (`GET`, `POST`, `PUT`, `DELETE`)
- **Validation** for required fields (`title`, `description`), enum values (`status`, `priority`), and query parameters
- **Pagination**, **Filtering** (`status`, `priority`, `search`), and **Sorting** (`sortBy`, `order`) on `GET /tasks`
- **Bearer Token Authentication** (`POST /auth/token`) protecting write endpoints (`POST`, `PUT`, `DELETE`)
- Centralized error handling with consistent JSON responses and HTTP status codes (`200`, `201`, `400`, `401`, `404`, `500`)

---

## Getting Started Locally

### Prerequisites
- Node.js `>= 20`
- npm `>= 10`

### Install & Run

```bash
cd backend
npm install
npm start
```

The API server starts on `http://localhost:4000` (override with `PORT=5000 npm start`).

### Run Automated Tests

```bash
npm test
```

---

## Authentication

Write endpoints (`POST /tasks`, `PUT /tasks/:id`, `DELETE /tasks/:id`) require an `Authorization: Bearer <token>` header.

### `POST /auth/token`

Request:
```json
{
  "username": "pratik-lead"
}
```

Response (`200 OK`):
```json
{
  "success": true,
  "tokenType": "Bearer",
  "expiresIn": 3600,
  "accessToken": "<signed-token>"
}
```

---

## API Endpoints

### 1. Retrieve All Tasks — `GET /tasks`

Supports optional query parameters:
- `page` (integer, default `1`)
- `limit` (integer `1–100`, default `10`)
- `status` (`pending` | `in-progress` | `completed`)
- `priority` (`low` | `medium` | `high`)
- `search` (case-insensitive match on `title` or `description`)
- `sortBy` (`createdAt` | `updatedAt` | `title` | `priority` | `status`, default `createdAt`)
- `order` (`asc` | `desc`, default `desc`)

Sample Request:
```bash
curl "http://localhost:3000/tasks?status=pending&sortBy=priority&order=desc&page=1&limit=5"
```

Response (`200 OK`):
```json
{
  "success": true,
  "data": [
    {
      "id": "task-3",
      "title": "Prepare Q4 Campaign Analytics Report",
      "description": "Compile conversion metrics from property inquiry landing pages for client review.",
      "status": "pending",
      "priority": "low",
      "createdAt": "2026-11-26T18:00:00.000Z",
      "updatedAt": "2026-11-26T18:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 5,
    "total": 1,
    "totalPages": 1,
    "hasNextPage": false,
    "hasPrevPage": false
  }
}
```

### 2. Retrieve Task by ID — `GET /tasks/:id`

Sample Request:
```bash
curl http://localhost:3000/tasks/task-1
```

Response (`200 OK`) or (`404 Not Found` if missing):
```json
{
  "success": true,
  "data": {
    "id": "task-1",
    "title": "Audit Real Estate Landing Page Accessibility",
    "description": "Verify WCAG 2.1 AA contrast ratios, keyboard navigation, and landmark regions.",
    "status": "completed",
    "priority": "high",
    "createdAt": "2026-11-26T18:00:00.000Z",
    "updatedAt": "2026-11-26T18:00:00.000Z"
  }
}
```

### 3. Create a Task — `POST /tasks` (Auth Required)

Sample Request:
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Launch Real Estate PPC Campaign",
    "description": "Configure ad groups and conversion tracking.",
    "priority": "high"
  }'
```

Response (`201 Created`):
```json
{
  "success": true,
  "data": {
    "id": "task-a1b2c3d4",
    "title": "Launch Real Estate PPC Campaign",
    "description": "Configure ad groups and conversion tracking.",
    "status": "pending",
    "priority": "high",
    "createdAt": "2026-11-26T18:10:00.000Z",
    "updatedAt": "2026-11-26T18:10:00.000Z"
  }
}
```

### 4. Update a Task — `PUT /tasks/:id` (Auth Required)

Sample Request:
```bash
curl -X PUT http://localhost:3000/tasks/task-1 \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Audit Real Estate Landing Page Accessibility",
    "description": "WCAG 2.1 AA audit signed off.",
    "status": "completed",
    "priority": "high"
  }'
```

### 5. Delete a Task — `DELETE /tasks/:id` (Auth Required)

Sample Request:
```bash
curl -X DELETE http://localhost:3000/tasks/task-3 \
  -H "Authorization: Bearer <TOKEN>"
```

Response (`200 OK`):
```json
{
  "success": true,
  "message": "Task \"task-3\" deleted successfully.",
  "data": { "...": "..." }
}
```
