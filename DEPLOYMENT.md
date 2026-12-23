# SPNW Educational Palace — Production Deployment Guide

This repository contains two separate runtime services:
1. **Next.js Frontend** (repository root `.`) — deployed to **Vercel**
2. **Express + Mongoose API Backend** (`backend/` directory) — deployed to a **persistent Node.js host** (e.g., Render, Railway, Fly.io, or a VPS) connected to **MongoDB Atlas** and **Cloudinary**

> The Express backend uses a persistent HTTP server, rotating file logs, temporary disk uploads prior to Cloudinary upload, and an in-process midnight attendance scheduler, so it should run on a long-lived Node.js service rather than Vercel Serverless Functions.

---

## 1. Environment Variables (Names Only)

### A. Vercel (Next.js Frontend)

Required:
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_APP_URL`

### B. Backend Host (`backend/` Express API)

Required in production (`NODE_ENV=production` fails startup if `CORS_ORIGIN`, `JWT_SECRET`, `ATTENDANCE_PIN_PEPPER`, or `MONGODB_URI` is missing):
- `NODE_ENV`
- `PORT`
- `MONGODB_URI`
- `MONGODB_DB_NAME`
- `CORS_ORIGIN`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `COOKIE_NAME`
- `ATTENDANCE_PIN_PEPPER`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `CLOUDINARY_FOLDER`

Optional / Attendance & Network Overrides:
- `SPNW_CAMPUS_LAT`
- `SPNW_CAMPUS_LNG`
- `SPNW_CAMPUS_RADIUS_METERS`
- `SPNW_MAX_GPS_ACCURACY_METERS`
- `MONGODB_DNS_SERVERS`

One-time Admin Bootstrap / Seeding Only (set temporarily when running the bootstrap script, then remove):
- `ADMIN_SEED_NAME`
- `ADMIN_SEED_EMAIL`
- `ADMIN_SEED_PASSWORD`

---

## 2. Build and Start Commands

### Backend Host (`backend/`)
- **Root Directory:** `backend`
- **Install Command:** `npm install`
- **Build / Check Command:** `npm run check` *(no compilation step required)*
- **Start Command:** `npm start` *(runs `node server.js`)*
- **One-Time Admin Creation:** `npm run bootstrap:admin`
- **Optional Initial Content Seed:** `npm run seed`

### Vercel (Next.js Frontend)
- **Root Directory:** `.` *(repository root)*
- **Install Command:** `npm install`
- **Build Command:** `npm run build` *(runs `next build`)*
- **Start Command:** `npm start` *(runs `next start`; managed automatically by Vercel)*

---

## 3. Recommended Order of Deployment

1. **Provision Database & Media Storage**
   - Create/verify the **MongoDB Atlas** cluster, database user, and Network Access allowlist for your backend host.
   - Create/verify your **Cloudinary** account and API credentials.

2. **Deploy the Backend (`backend/`)**
   - Deploy the `backend/` service on your Node.js host with all required backend environment variables (set `NODE_ENV` to `production` and include your planned frontend domain in `CORS_ORIGIN`).
   - Run `npm run bootstrap:admin` once (with `ADMIN_SEED_NAME`, `ADMIN_SEED_EMAIL`, and `ADMIN_SEED_PASSWORD` set temporarily) to create the initial `super_admin` user, then remove `ADMIN_SEED_PASSWORD`.
   - Verify the backend readiness endpoint (`/api/health/ready`) returns HTTP `200`.

3. **Deploy the Frontend to Vercel**
   - Import the repository in Vercel with Root Directory `.`.
   - Configure `NEXT_PUBLIC_API_URL` (pointing to your deployed backend `/api` URL) and `NEXT_PUBLIC_APP_URL` (your production site URL).
   - Deploy and confirm the build succeeds.

4. **Finalize CORS & Run Smoke Tests**
   - Ensure `CORS_ORIGIN` on the backend host exactly matches your final Vercel / custom domain origins (comma-separated if supporting both apex and `www`), and restart the backend if updated.
   - Verify `/sitemap.xml`, `/robots.txt`, `/admin/login`, public inquiry submission, and Cloudinary image uploads end-to-end.
