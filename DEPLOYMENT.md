# SPNW Educational Palace — Hostinger Production Deployment Guide

This repository contains two separate Node.js applications deployed to **Hostinger managed Node.js hosting**, backed by **MongoDB Atlas** and **Cloudinary**:

1. **Next.js Frontend** (repository root `.`) — e.g. `https://yourdomain.com`
2. **Express + Mongoose API Backend** (`backend/` directory) — e.g. `https://api.yourdomain.com`

> **Runtime requirement:** **Node.js `20.19.0` or newer** is required for the backend (Mongoose 9 / MongoDB Node.js driver v7, declared in `backend/package.json` `engines.node`). Select Node 20.19+ (or Node 22 LTS / 24 LTS) for both Hostinger apps in hPanel.

> **Always-on single instance:** The Express backend runs an in-process midnight `Asia/Karachi` attendance scheduler, writes rotating logs to `backend/logs/`, and stages uploaded images briefly in `backend/uploads/` before forwarding them to Cloudinary. Run it as a persistent single Node.js process on Hostinger (do not run multiple duplicate workers without moving the scheduler and rate-limit stores to shared infrastructure).

> **Windows-only local scripts:** The helper scripts under `backend/scripts/` (`*.ps1` and `start-backend-hidden.vbs`) are strictly for local Windows development. Do **not** invoke them on Hostinger (Linux); always use `npm start`.

---

## 1. Environment Variables (Names Only)

Never commit `.env` files or paste secret values into documentation or Git history.

### A. Frontend Hostinger App (repository root `.`)

> **Important:** Next.js inlines `NEXT_PUBLIC_*` variables during `npm run build`. Configure all of them in Hostinger **before** triggering the production build (and rebuild whenever any value changes).

Required:
- `NEXT_PUBLIC_API_URL` *(e.g. `https://api.yourdomain.com/api`)*
- `NEXT_PUBLIC_APP_URL` *(e.g. `https://yourdomain.com`)*

Optional public contact overrides (defaults are bundled if omitted):
- `NEXT_PUBLIC_ACADEMY_PHONE`
- `NEXT_PUBLIC_ACADEMY_EMAIL`

### B. Backend Hostinger App (`backend/`)

Required in production (`NODE_ENV=production` refuses to start if `MONGODB_URI`, `CORS_ORIGIN`, `JWT_SECRET`, or `ATTENDANCE_PIN_PEPPER` is missing or blank):
- `NODE_ENV` *(set to `production`)*
- `PORT` *(use the port assigned by Hostinger if injected; otherwise `5000`)*
- `MONGODB_URI` *(MongoDB Atlas SRV connection string)*
- `MONGODB_DB_NAME` *(defaults to `spnw_database`)*
- `CORS_ORIGIN` *(comma-separated exact frontend origins, e.g. `https://yourdomain.com,https://www.yourdomain.com`)*
- `JWT_SECRET` *(strong random secret; minimum 32+ random bytes)*
- `JWT_EXPIRES_IN` *(defaults to `7d`)*
- `COOKIE_NAME` *(defaults to `spnw_admin_token`)*
- `ATTENDANCE_PIN_PEPPER` *(separate strong random secret for HMAC-SHA256 teacher PIN digests — do not rotate after PINs are created without resetting teacher PINs)*
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `CLOUDINARY_FOLDER` *(defaults to `spnw-educational-palace`)*

Optional attendance & network overrides:
- `SPNW_CAMPUS_LAT`
- `SPNW_CAMPUS_LNG`
- `SPNW_CAMPUS_RADIUS_METERS`
- `SPNW_MAX_GPS_ACCURACY_METERS`
- `MONGODB_DNS_SERVERS` *(comma-separated IPs, only if the host DNS cannot resolve Atlas SRV records)*

One-time admin bootstrap / seeding only (**remove `ADMIN_SEED_PASSWORD` immediately after running `bootstrap:admin`**):
- `ADMIN_SEED_NAME`
- `ADMIN_SEED_EMAIL`
- `ADMIN_SEED_PASSWORD`

---

## 2. Build, Check, and Start Commands

### Backend Hostinger App (`backend/`)
- **Application Root:** `backend`
- **Node.js Version:** `20.19+` (LTS recommended)
- **Install Command:** `npm ci` *(or `npm install`)*
- **Build / Verification Command:** `npm run check && node --test tests/attendance.test.js tests/stage2c-sync.test.js`
- **Start Command:** `npm start` *(runs `node server.js`)*
- **One-Time Admin Creation:** `npm run bootstrap:admin`
- **Optional Initial Content Seed:** `npm run seed` *(skips collections that already have documents)*

### Frontend Hostinger App (`.` repository root)
- **Application Root:** `.`
- **Node.js Version:** `20.19+` (LTS recommended)
- **Install Command:** `npm ci` *(or `npm install`)*
- **Build Command:** `npm run build` *(runs `next build` after `NEXT_PUBLIC_*` variables are set)*
- **Start Command:** `npm start` *(runs `next start`)*

---

## 3. Recommended Deployment Order

1. **Configure MongoDB Atlas**
   - Confirm your Atlas cluster is active (not paused) and uses database `spnw_database` (matching `MONGODB_DB_NAME`).
   - Create a dedicated database user with read/write privileges on that database only.
   - Add Hostinger's outbound server IP address(es) to **Atlas Network Access** (avoid leaving `0.0.0.0/0` open permanently unless Hostinger cannot provide a stable outbound IP).

2. **Configure Cloudinary**
   - Confirm your Cloudinary cloud name, API key, and API secret are active and copy them into the backend Hostinger environment variables.
   - Verify upload limits and storage quota (the API enforces a 5 MB per-image limit and accepts verified JPEG, PNG, WEBP, and AVIF images only).

3. **Deploy the Backend (`backend/`)**
   - Connect the repository in Hostinger hPanel and configure a Node.js app with root `backend/`, Node `20.19+`, and all required backend environment variables (including `NODE_ENV=production` and `ATTENDANCE_PIN_PEPPER`).
   - Confirm the Hostinger-assigned `PORT` is used automatically (`server.js` reads `process.env.PORT`).
   - Run `npm run bootstrap:admin` once via SSH/terminal with `ADMIN_SEED_NAME`, `ADMIN_SEED_EMAIL`, and `ADMIN_SEED_PASSWORD` set temporarily.
   - Immediately remove `ADMIN_SEED_PASSWORD` from Hostinger environment variables and restart the backend.
   - Confirm `GET https://<your-api-domain>/api/health/ready` returns HTTP `200` with database connected.

4. **Deploy the Frontend (`.` root)**
   - Create the second Hostinger Node.js app at the repository root `.` with Node `20.19+`.
   - Set `NEXT_PUBLIC_API_URL` (ending in `/api`) and `NEXT_PUBLIC_APP_URL` **before** running `npm run build`.
   - Build and start the app with `npm start`.

5. **Connect Domains, HTTPS & CORS**
   - Enable HTTPS / SSL certificates in Hostinger for both the frontend and API domains.
   - Verify `CORS_ORIGIN` on the backend exactly matches every production frontend origin (`https://yourdomain.com`, plus `https://www.yourdomain.com` if used) with no trailing slashes. Restart the backend after updating.

---

## 4. Proxy, Rate Limiting, and Cookie Configuration Notes

- **Reverse proxy (`trust proxy`):** `backend/app.js` sets `app.set('trust proxy', 1)` so `express-rate-limit` and audit logs see the client IP behind one reverse proxy. After deploying to Hostinger, verify that logged client IPs match the real visitor IP (not `127.0.0.1` or a proxy IP). If Hostinger CDN / Cloudflare adds an extra proxy hop in front of the Node app, adjust the hop count accordingly.
- **Contact proxy rate limiting:** `src/app/api/contact/route.ts` enforces an in-memory per-IP limit (`15` requests per `15` minutes, using `x-real-ip` or the rightmost `x-forwarded-for` entry) in addition to the backend `enquiryRateLimiter` (`30` per `15` minutes). In-memory limits reset on restart and apply per Node.js process.
- **Cookie & token storage follow-up (deferred until final domains are confirmed):**
  - If the frontend and API share the same apex domain (e.g. `yourdomain.com` and `api.yourdomain.com`), cookies can use `sameSite: 'lax'` (plus optional cookie-only auth that removes the JSON token and `sessionStorage` copy).
  - If the frontend and API live on different apex domains, cookies require `sameSite: 'none'` and `secure: true` (already enabled when `NODE_ENV=production`) together with CSRF protection (e.g., strict `Origin`/`Referer` verification or a double-submit token).
  - Keep `NODE_ENV=production` on the backend so `httpOnly` and `secure` cookie flags remain active.

---

## 5. Post-Deployment Smoke Test Checklist

- [ ] `GET https://<api-domain>/api/health/ready` returns HTTP `200` (MongoDB connected, Cloudinary configured).
- [ ] `https://<frontend-domain>/`, `/about`, `/courses`, `/teachers`, `/gallery`, `/testimonials`, `/contact`, `/admissions`, `/teacher-attendance`, `/sitemap.xml`, and `/robots.txt` load over HTTPS with HTTP `200` and zero console/mixed-content errors.
- [ ] Backend startup fails cleanly if a required production env var (`MONGODB_URI`, `CORS_ORIGIN`, `JWT_SECRET`, `ATTENDANCE_PIN_PEPPER`) is omitted.
- [ ] Admin login succeeds at `/admin/login`, refreshes session cleanly, and unauthenticated requests to `/api/dashboard/overview`, `/api/enquiries`, and `/api/admin/attendance/overview` return `401`.
- [ ] Password change endpoint (`PUT /api/auth/change-password`) returns `429` after repeated requests (10 per 15 min).
- [ ] Single and bulk image uploads succeed to Cloudinary, invalid extensions (`.svg`/`.html`) and spoofed file contents return `400`, and no temp files remain in `backend/uploads/`.
- [ ] Contact form (`POST /api/contact`), admission modal enquiry, and public student review submission persist to MongoDB Atlas, and rate limiting returns `429` when exceeded.
- [ ] Teacher attendance kiosk PIN login, Arrival/Departure, leave request, correction request, CSV report export (including rejecting invalid `?type=`), and midnight `Asia/Karachi` scheduler work as expected.
- [ ] `ADMIN_SEED_PASSWORD` has been removed from Hostinger backend environment variables after bootstrap.
- [ ] Logged client IP addresses match real visitor IPs behind Hostinger's proxy.
