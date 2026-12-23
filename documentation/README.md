# SPNW Educational Palace — Full-Stack Project Documentation

## 1. Overview

SPNW Educational Palace is a full-stack educational institution web portal built with:
- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Three.js
- **Backend:** Node.js, Express 4 (MVC Architecture), Mongoose 8, Zod validation, JWT + HTTP-only cookies, Multer
- **Database:** MongoDB Atlas
- **Media Storage:** Cloudinary (with local `backend/uploads/` fallback in development when Cloudinary keys are unset)

---

## 2. Project Folder Structure

```text
spnw-educational-palace/
├── public/                      # Static assets (images, fonts, icons, instructors)
├── src/
│   ├── app/                     # Next.js App Router pages (public + /admin + /admin/login)
│   ├── components/              # Modular UI components (including components/admin/*)
│   ├── context/                 # React contexts (AuthContext.tsx)
│   ├── data/                    # Static academy data & fallback datasets
│   ├── hooks/                   # Custom React hooks
│   ├── lib/                     # Core helpers & form validations
│   ├── services/                # Typed frontend API client services (api.ts, *Service.ts)
│   ├── styles/                  # Custom CSS animations
│   ├── types/                   # TypeScript domain interfaces
│   └── utils/                   # Formatters & media URL resolvers
├── backend/
│   ├── config/                  # Environment loader, MongoDB Atlas connection, Cloudinary config
│   ├── controllers/             # Express route controllers
│   ├── middleware/              # JWT auth, Zod validation, Multer uploads, rate limits, error handler
│   ├── models/                  # Mongoose schemas (Admin, Teacher, GalleryItem, Testimonial, Enquiry)
│   ├── routes/                  # Express modular routers
│   ├── services/                # Business logic & Cloudinary upload/delete services
│   ├── utils/                   # ApiError, ApiResponse, asyncHandler, JWT helpers, seed script
│   ├── validators/              # Zod request validation schemas
│   ├── uploads/                 # Temporary / local fallback upload directory
│   ├── app.js                   # Express app configuration & middleware pipeline
│   ├── server.js                # HTTP server entry point & graceful shutdown
│   ├── package.json             # Backend scripts & dependencies
│   └── .env                     # Backend environment secrets (gitignored)
├── documentation/
│   ├── API.md                   # Complete REST API reference
│   └── README.md                # Architecture & setup guide
├── .env.local                   # Frontend environment config (gitignored)
├── .gitignore
└── package.json                 # Frontend scripts & dependencies
```

---

## 3. Environment Configuration

### Frontend (`.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_ACADEMY_PHONE="+92 336 1325672"
NEXT_PUBLIC_ACADEMY_EMAIL="spnwedu@gmail.com"
```

### Backend (`backend/.env`)
Copy `backend/.env.example` to `backend/.env` and configure:
- `PORT`: Backend HTTP port (default `5000`)
- `NODE_ENV`: `development` or `production`
- `MONGODB_URI`: MongoDB Atlas connection string
- `CORS_ORIGIN`: Comma-separated allowed frontend origins (e.g. `http://localhost:3000`)
- `JWT_SECRET`: Strong random secret for signing admin JWTs
- `JWT_EXPIRES_IN`: Token lifetime (default `7d`)
- `COOKIE_NAME`: HTTP-only cookie name (default `spnw_admin_token`)
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_FOLDER`
- Optional for initial seeding: `ADMIN_SEED_NAME`, `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD`

---

## 4. Running Locally

### Start Backend API
```bash
cd backend
npm install
npm run seed   # Optional: seeds initial data & super_admin when collections are empty
npm run dev    # Runs on http://localhost:5000
```

### Start Frontend Portal
```bash
npm install
npm run dev    # Runs on http://localhost:3000
```

### Production Build & Checks
```bash
# Frontend
npx tsc --noEmit
npm run lint
npm run build
npm run start

# Backend
cd backend
npm run check
npm run start
```

---

## 5. Implemented Modules

1. **Teachers (`/api/teachers`)**: Managing Directors, Male Faculty, and Female Faculty profiles with Cloudinary photo uploads.
2. **Gallery (`/api/gallery`)**: Categorized campus photo gallery (`events`, `students`, `teachers`, `campus`, `classrooms`) with Cloudinary uploads.
3. **Testimonials (`/api/testimonials`)**: Student reviews and success stories with optional photo uploads.
4. **Enquiries (`/api/enquiries`)**: Public contact & enrollment inquiry submissions with rate limiting, WhatsApp deep-link generation, and admin status tracking (`new`, `in_progress`, `resolved`, `archived`).
5. **Admin Authentication (`/api/auth`)**: Bcrypt password hashing, JWT + HTTP-only cookie sessions, role-based access (`super_admin`, `admin`), and password management.
6. **Admin Dashboard (`/api/dashboard`)**: Aggregated counts, recent enquiries, and MongoDB/Cloudinary health indicators, backed by a protected Next.js `/admin` dashboard UI.
