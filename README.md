# Osumare Marketing Solutions — Engineering Assignments

This repository contains both the **Front-End** and **Back-End** engineering assignments for Osumare Marketing Solutions.

## 1. Front-End: Responsive Real Estate Landing Page (`/frontend`)

- Built with semantic **HTML5**, modular **CSS3** (custom properties, CSS Grid & Flexbox), and vanilla **ES6+ JavaScript**.
- Responsive across desktop, tablet, and mobile viewports.
- Accessible (WCAG 2.1 AA landmarks, skip-to-content link, keyboard-navigable FAQ accordion, testimonial carousel, accessible modal, and form validation).
- Optimized vector SVG assets with lazy loading for below-the-fold media.

### Preview Locally
Open `frontend/index.html` in any modern browser, or serve the `frontend/` directory with a static server:
```bash
npx serve frontend
```

## 2. Back-End: Express.js Tasks RESTful API (`/backend`)

- Built with **Node.js** and **Express.js** using an in-memory task store.
- Full CRUD endpoints (`GET /tasks`, `GET /tasks/:id`, `POST /tasks`, `PUT /tasks/:id`, `DELETE /tasks/:id`).
- Includes pagination, filtering, sorting, Bearer token authentication (`POST /auth/token`), input validation, centralized error handling, and integration tests.

See [`backend/README.md`](backend/README.md) for setup, API documentation, and `curl` examples.
# Osumare-Marketing-Solutions
