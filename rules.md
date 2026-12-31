# SPNW Educational Palace — Frontend Rebuild Rules

These rules govern the frontend rebuild of the SPNW Educational Palace website. Existing repository rules from [`AGENTS.md`](./AGENTS.md) are preserved below alongside the project rules requested for this rebuild.

---

## 1. Existing Repository Rules (Preserved from `AGENTS.md`)

<!-- BEGIN:nextjs-agent-rules -->

### This is NOT the Next.js you know

This version (`next` `^16.4.6`) has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from `AGENTS.md`'s directory) before writing any code. Heed deprecation notices.

`AGENTS.md` itself is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Do not remove that block from `AGENTS.md`.

<!-- END:nextjs-agent-rules -->

---

## 2. Project & Content Rules

1. **Established International School Aesthetic**: Use clear typographic hierarchy (`Source Serif 4` + `Source Sans 3`), generous vertical and horizontal spacing, a consistent 12-column editorial grid, hairline rules, and authentic SPNW photography.
2. **Original, Purpose-Built Page Layouts**: Give every page a layout tailored to its content. Do not reuse the same card-grid template across sections or pages.
3. **Strict Anti-Patterns (Banned)**:
   - No generic AI or SaaS visual patterns (no floating badge spam, glowing bento boxes, pill-chip overload, or dark-neon accents).
   - No emojis anywhere in UI copy or labels.
   - No glowing effects (`blur-3xl` orbs, neon drop-shadows, `shadow-gold-glow`).
   - No decorative gradients (use flat, architectural colour fields and hairline rules; subtle functional photo scrims are permitted only where legibility over photography requires it).
   - No excess icons (use icons only when they clarify action, navigation, or status).
   - No repeated identical card grids across consecutive sections.
   - No needless animation (no floating particles, pulsing ping dots, spinning 3D WebGL book, scroll-bounce gimmicks, or decorative parallax). Respect `prefers-reduced-motion: reduce`.
4. **No Fake Content or Statistics**:
   - Every name, date, qualification, course, contact detail, address, map link, review, photo, video, and statistic must come from verified project files, live APIs, or explicit user confirmation.
   - Never fabricate alumni counts, pass rates, student counts, fee figures, ratings, accreditations, or placeholder reviews.
   - Ask the user for any missing information before writing copy that depends on it.

---

## 3. Protected Systems, Data & Assets (Do Not Modify)

Never alter, break, remove, or expose any of the following:

- **Backend**: Everything under `backend/` (Express, Mongoose models, controllers, routes, services, validators, middleware, scripts, tests, logs, uploads).
- **Database**: MongoDB Atlas connection, schemas, seed data, and collections.
- **APIs**: All backend `/api/*` endpoints and contracts, plus existing Next.js route handlers under `src/app/api/*` (`contact`, `admissions`, `admin/directors`, `admin/instructors`).
- **Authentication**: Admin JWT + HTTP-only cookie flow (`spnw_admin_token`), `AuthContext` contract, role checks (`admin`, `super_admin`), password change, and teacher kiosk PIN session auth.
- **Teacher Attendance System**: All public kiosk flows (`/teacher-attendance`) and admin attendance workflows (daily dashboard, teacher & PIN management, import-public, manual GPS exception, confirm absent, correction requests, leave requests & cancellation reviews, CSV reports export, audit logs, settings).
- **Cloudinary & Media Storage**: Upload/delete contracts, URL resolution (`resolveMediaUrl`), and `next.config.ts` `images.remotePatterns` (`res.cloudinary.com`, `localhost:5000`).
- **Environment Variables & Secrets**: `.env.local`, `.env.example`, `backend/.env`, `backend/.env.example`. Never read secret values into docs or commit populated env files.
- **All Existing Features**: Course inquiry modal (`EnrollmentModal`), Contact form with WhatsApp deep link, Video modal (3 videos), `FloatingWhatsapp` (kept; `AiAdvisor` removed per user approval), `ScrollToTop`, Testimonials submission (`WriteReviewModal`, pending moderation), Faculty directory & profile/biography modals, Gallery category filter/pagination/lightbox, all Admin CRUD panels.
- **Confirmed Rebuild Decisions**: Standard `dir="ltr"` on `<html>`; official campus address shown in the footer on every page; dynamic footer copyright year; Privacy Policy date left unchanged until confirmed; primary audience is **parents and students first**; only verified facts (no alumni or result statistics); keep `src/lib/db.ts` and thin wrappers (`Navbar.tsx`, `Footer.tsx`, `PageTransition.tsx`) for now; remove 3D scene & `three` deps; present active-component deletion list before deleting any active page or component.
- **All Public URLs & Redirects**: `/`, `/about`, `/courses`, `/courses/english`, `/courses/computer`, `/courses/tuition`, `/courses/:slug` redirect, `/admissions` redirect, `/teachers`, `/trainers`, `/gallery`, `/testimonials`, `/contact`, `/privacy-policy`, `/terms`, `/teacher-attendance`, `/admin/login`, `/admin`, `/robots.txt`, `/sitemap.xml`.
- **All Logos, Photos & Videos**: Everything under `public/` and `backup/` remains intact.

---

## 4. Workflow, Deletion & Approval Gates

1. **Inspection Before Changes**: Audit features, active import graph, dead files, and missing institutional details before planning deletions or code changes.
2. **Design Approval Gate**: Present `FRONTEND_PRD.md` and the homepage design direction and **STOP** for explicit user approval before backing up, branching, deleting, or rewriting UI code.
3. **Git Safety**: After approval, back up the current `main` state (verified commit/tag or backup ref) and work strictly on a separate feature branch. Never commit directly to `main`.
4. **Approved Deletions Only**: Delete only the frontend files explicitly approved by the user. Never delete `backend/`, `src/app/api/*`, `public/`, `backup/`, or env files. Ask first whenever unsure about a file (for example, `src/lib/db.ts` or active 3D scene files).
5. **Incremental Build**: Build page by page, showing the **Homepage** first for review before proceeding through the remaining pages.
6. **Quality Verification**:
   - Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`.
   - Test every page and feature on mobile and desktop viewports.
   - Target **WCAG 2.2 AA** compliance across colour contrast, keyboard navigation, focus visibility, semantics, reduced motion, and touch targets.
   - Target **Lighthouse 90+** on mobile (Performance, Accessibility, Best Practices, SEO).
7. **No Unapproved Merge or Deploy**: Report all changes and verification results clearly. Do not merge into `main` or deploy without explicit user approval.
8. **When Unsure, Ask**: Stop and ask before making assumptions about institutional copy, visual preferences, or file deletions.
