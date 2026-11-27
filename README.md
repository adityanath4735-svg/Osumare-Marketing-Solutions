# Osumare Marketing Solutions — Engineering Assignments

A full-stack submission for **Osumare Marketing Solutions**, combining a responsive **Real Estate Digital Marketing Landing Page** and an **Express.js RESTful Tasks API**.

---

## Project Brief & Highlights

### 1. Front-End: Responsive Real Estate Landing Page (`frontend/`)
- **Pixel-Faithful & Responsive**: Built with semantic HTML5 and modular CSS3 (CSS custom properties, Grid, Flexbox) adapting cleanly across desktop, tablet, and mobile viewports.
- **Interactive UI**: Vanilla ES6+ JavaScript powering the single-open FAQ accordion, testimonial carousel, accessible video preview modal (`Escape` + focus management), and client-side contact form validation.
- **Performance & Accessibility (WCAG 2.1 AA)**: Skip-to-content link, ARIA landmarks/states, keyboard navigation, `:focus-visible` rings, `prefers-reduced-motion` support, and 16 lightweight SVG assets with `loading="lazy"` on below-the-fold media.

### 2. Back-End: Express.js Tasks RESTful API (`backend/`)
- **In-Memory CRUD**: `GET /tasks`, `GET /tasks/:id`, `POST /tasks`, `PUT /tasks/:id`, `DELETE /tasks/:id`.
- **Validation & Error Handling**: Strict payload/query validation (`400`), resource not-found (`404`), malformed JSON handling, and centralized error middleware (`500`).
- **Bonus Features**:
  - **Pagination** (`page`, `limit`, `total`, `totalPages`, `hasNextPage`, `hasPrevPage`)
  - **Filtering & Sorting** (`status`, `priority`, `search`, `sortBy`, `order`)
  - **Bearer Token Authentication** (`POST /auth/token` issuing HMAC-SHA256 tokens protecting `POST`, `PUT`, `DELETE`)
- **Automated Tests**: 12 integration tests using Node's built-in test runner (`node --test`).

---

## Quick Start

```bash
# 1. Install backend dependencies
cd backend && npm install && cd ..

# 2. Start the server (serves Landing Page at / and API at /tasks)
npm start

# 3. Run all 12 API integration tests
npm test
```

Once running on `http://localhost:4000`:
- **Landing Page**: `http://localhost:4000/`
- **Tasks API**: `http://localhost:4000/tasks`
- **API Overview**: `http://localhost:4000/api`
- **Health Check**: `http://localhost:4000/health`

See [`backend/README.md`](backend/README.md) for full API documentation and `curl` examples.
