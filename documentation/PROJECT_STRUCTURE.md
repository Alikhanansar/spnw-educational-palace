# Project Structure

The existing Next.js frontend remains at the repository root. The Express/Mongoose backend is a separate application under `backend/`; no files were moved to create this layout.

```text
.
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   ├── utils/
│   ├── validators/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── documentation/
│   ├── API.md
│   ├── DATABASE.md
│   └── PROJECT_STRUCTURE.md
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── styles/
│   ├── types/
│   └── utils/
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── tsconfig.json
```

## Frontend (repository root)

- `src/app/` — Next.js App Router layouts, pages, and route handlers.
- `src/components/` — reusable UI and feature components, grouped by role such as `layout/`, `ui/`, and feature folders.
- `src/hooks/` — reusable React hooks.
- `src/context/` — shared React context.
- `src/services/` — client-side service integrations.
- `src/lib/`, `src/utils/` — shared helpers and utilities.
- `src/data/` — static application content.
- `src/styles/` — global and supplementary styles.
- `src/types/` — shared TypeScript types.
- `public/` — static assets served by Next.js.

## Backend (`backend/`)

- `config/` — environment loading and database/integration configuration.
- `routes/` — REST endpoint declarations and route composition.
- `controllers/` — HTTP request/response handling.
- `services/` — application operations used by controllers.
- `models/` — Mongoose schemas and models.
- `middleware/` — request middleware such as authentication, validation, and error handling.
- `validators/` — request input schemas.
- `utils/` — shared backend helpers.
- `uploads/` — local fallback upload location; uploaded files are ignored by Git.
- `app.js` — Express app and middleware setup.
- `server.js` — database connection and HTTP server startup.

## Environment and dependencies

The root `package.json` manages the Next.js frontend; `backend/package.json` manages the API. Keep local secrets in root `.env.local` or `backend/.env`. The committed `.env.example` files are templates only—replace placeholders locally and never put real credentials in them.
