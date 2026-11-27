# Osumare Marketing Solutions — Engineering Assignments

A full-stack submission for **Osumare Marketing Solutions**, featuring a **Responsive Real Estate Digital Marketing Landing Page** (`frontend/`) and a modular **Express.js RESTful Tasks API** (`backend/`).

---

## Repository Structure

```text
Osumare Marketing Solution/
├── .github/workflows/ci.yml        # Automated CI (tests + syntax checks)
├── package.json                    # Root convenience scripts (start, dev, test, frontend)
├── README.md                       # Project overview & documentation
├── frontend/
│   ├── index.html                  # Semantic HTML5 landing page (WCAG 2.1 AA)
│   ├── css/styles.css              # Modular CSS3 with design tokens & responsive breakpoints
│   ├── js/main.js                  # FAQ accordion, carousel, modal & form validation
│   └── assets/                     # 16 optimized vector SVG illustrations & icons
└── backend/
    ├── package.json                # Express.js API manifest
    ├── README.md                   # Detailed API documentation & curl examples
    ├── src/
    │   ├── app.js                  # Express app, security/CORS headers, static hosting, routes
    │   ├── server.js               # HTTP server entrypoint (default port 4000)
    │   ├── controllers/            # Route handlers (taskController.js)
    │   ├── middleware/             # Auth (HMAC-SHA256), validation, error handling
    │   ├── routes/                 # /tasks and /auth routes
    │   ├── store/                  # In-memory task store with filter, sort, pagination
    │   └── utils/                  # Operational AppError class
    └── tests/
        └── tasks.test.js           # 12 end-to-end integration tests (node:test)
```

---

## 1. Front-End: Responsive Real Estate Landing Page (`frontend/`)

- **Pixel-Faithful Layout**: Implements every section from the Figma design—Header, Hero (`We Need Marketing`), Digital Mastery, 8 Service Cards, Digital Landscape (`We Are Expert`), Inquiries-to-Conversions (split + 2×2 grid), Expertise in Action, Your Peace of Mind, Testimonials carousel + modal, FAQ accordion, Contact form, and rounded Footer.
- **Responsive Across All Viewports**: CSS Grid, Flexbox, fluid `clamp()` typography, and breakpoints at `1024px`, `768px`, and `480px`.
- **Performance**: 16 lightweight SVG assets, `loading="lazy"` on below-the-fold images, `fetchpriority="high"` on the hero illustration, and `preconnect` for Google Fonts.
- **Accessibility (WCAG 2.1 AA)**: Skip-to-content link, semantic landmarks (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), ARIA accordion/carousel/status states, keyboard-accessible modal (`Escape` + focus restoration), `:focus-visible` outlines, and `prefers-reduced-motion` support.

---

## 2. Back-End: Express.js Tasks RESTful API (`backend/`)

### Endpoints Summary

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/` | Public | Serves the Front-End landing page |
| `GET` | `/api` | Public | API metadata & endpoint directory |
| `GET` | `/health` | Public | Server health check (`200 OK`) |
| `POST` | `/auth/token` | Public | Issues a signed HMAC-SHA256 Bearer token |
| `GET` | `/tasks` | Public | List tasks with pagination, filtering & sorting |
| `GET` | `/tasks/:id` | Public | Retrieve a single task by ID (`200` / `404`) |
| `POST` | `/tasks` | Bearer | Create a new task (`201` / `400` / `401`) |
| `PUT` | `/tasks/:id` | Bearer | Update an existing task (`200` / `400` / `401` / `404`) |
| `DELETE` | `/tasks/:id` | Bearer | Delete a task (`200` / `401` / `404`) |

### Bonus Capabilities Implemented
- **Pagination**: `page`, `limit` with `total`, `totalPages`, `hasNextPage`, `hasPrevPage`.
- **Filtering & Search**: `status` (`pending` | `in-progress` | `completed`), `priority` (`low` | `medium` | `high`), `search` (case-insensitive match on `title` & `description`).
- **Sorting**: `sortBy` (`createdAt`, `updatedAt`, `title`, `priority`, `status`) and `order` (`asc`, `desc`).
- **Stateless Auth**: Timing-safe HMAC-SHA256 Bearer token verification (`POST /auth/token`).
- **Security & Error Handling**: `nosniff`, `DENY` frame options, strict JSON/query validation, malformed JSON handling, and centralized error middleware.

See [`backend/README.md`](backend/README.md) for sample JSON payloads and `curl` commands.

---

## Quick Start & Testing

```bash
# Install backend dependencies
cd backend && npm install && cd ..

# Start the server (Landing Page at / and API at /tasks)
npm start

# Run all 12 integration tests
npm test
```

Once running on `http://localhost:4000`:
- **Landing Page**: `http://localhost:4000/`
- **Tasks API**: `http://localhost:4000/tasks`
- **API Overview**: `http://localhost:4000/api`
- **Health Check**: `http://localhost:4000/health`
