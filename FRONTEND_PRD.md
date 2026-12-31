# SPNW Educational Palace — Frontend Rebuild PRD

**Status:** Draft for Approval (Step 3 — awaiting Step 4 approval before any branch, deletion, or code change)  
**Scope:** Complete visual & frontend architecture rebuild of the Next.js 16 App Router site (`src/`) while leaving the Express/MongoDB/Cloudinary backend (`backend/`), Next.js API handlers (`src/app/api/*`), API service contracts (`src/services/*`), authentication, teacher attendance, env files, public URLs, and media assets (`public/`, `backup/`) unchanged.

---

## 1. Institution Snapshot (Verified from Repository)

| Attribute | Verified Value | Source |
|---|---|---|
| Full Crest Name | Super Power Networkers Educational Palace (S.P.N.W) | `public/images/home/navbar-logo.webp` |
| Public Name | SPNW Educational Palace | `src/lib/constants.ts`, `src/data/academy.ts` |
| Tagline | `Learn • Grow • Succeed` | `src/lib/constants.ts` |
| Established | May 2003 | `src/lib/constants.ts`, `src/data/academy.ts` |
| Leadership (static fallback) | Chairman: Mr. Rahmat Ullah; Managing Director: Mr. Hayat Ullah; Supervisor: Wilayat Wali; Lead Curriculum Developer: Nasr Ullah; Teacher In-charge: Sami Ullah | `src/data/homeLeadershipData.ts` |
| Address | H# 747, Street 33, D4 Phase 1, Supermarket, Hayatabad, Peshawar, Pakistan (`House #747, Street 33, D-4, Phase 1, Super Market, Hayatabad, Peshawar, Khyber Pakhtunkhwa, Pakistan`) | `src/lib/constants.ts`, `src/app/layout.tsx` |
| Timings | 2:00 PM – 8:00 PM, Monday – Saturday (`Sunday: Closed`) | `src/lib/constants.ts` |
| Phone / WhatsApp | `03361325672` (`https://wa.me/923361325672`) | `src/lib/constants.ts` |
| Email | `spnwedu@gmail.com` | `src/lib/constants.ts` |
| Google Maps | `https://maps.app.goo.gl/ep5s4k6p5iXQr7EB9?g_st=iwb` + embed URL | `src/lib/constants.ts` |
| Social Profiles | Facebook, Instagram (`@spnw01`), YouTube (`@spnw11`), TikTok (`@spnweducationalpalace`) | `src/lib/constants.ts` |
| Official Backend-Validated Inquiry Programs | 17 exact strings (Beginner → Perspectives Two, Special Grammar/Pronunciation/Conversation, MS Office, CIT, DIT, Handwriting & Calligraphy, English/Computer General, Web Development Essentials) | `backend/constants/programs.js`, `src/lib/validations.ts` |
| Verified Data Modules | 8 main programme areas (`eightMainProgrammeAreas`), 7 itemized course/exam track collections (`spnwOfficialCoursesData.ts`), 5 leadership + male & female faculty profiles (31 verified named profiles noted in `Statistics.tsx`), 47 fallback gallery records (`galleryData.ts`), 6 homepage FAQs (`faqs.ts`), 3 campus videos (`public/our videos/`) | Active `src/data/*` & `public/` |

> **Open Factual Placeholders (Confirm Before Build):** Tuition grade/class range (e.g., Grade 1–12 / Matric / FSc / BISE Peshawar / MDCAT/ECAT), primary audience priority, primary CTA wording (`Inquire` vs `Apply` vs `Visit`), updated legal policy dates, reference websites, and any verified alumni/result statistics (none invented). See **Section 16**.

---

## 2. Sitemap & Route Preservation Matrix

All 19 existing routes and redirects remain intact at their exact URLs.

| URL | Type | Indexed (SEO) | Primary Purpose | Data Source |
|---|---|---|---|---|
| `/` | Public Page | Yes (`1.0`) | Institutional overview, divisions, heritage, leadership, reviews, campus life, FAQ | Static verified data + live `/api/teachers`, `/api/testimonials`, `/api/gallery` |
| `/about` | Public Page | Yes (`0.8`) | History (since May 2003), leadership narrative, Vision, Mission, Core Values | Static verified content + authentic building & classroom photos |
| `/courses` | Public Page | Yes (`0.9`) | Programme index across 3 divisions (English, Computer & IT, Tuition & Calligraphy) | `spnwOfficialCoursesData.ts` |
| `/courses/english` | Public Page | Yes (`0.85`) | English progression (`Beginner` → `C2` + Special classes) & international exam prep (IELTS, PTE, Duolingo, TOEFL, etc.) | `spnwOfficialCoursesData.ts` (preserves `#section-english-language`, `#section-examination-preparation`) |
| `/courses/computer` | Public Page | Yes (`0.85`) | Basic Computer, MS Office, IT Diplomas (CIT/DIT), Graphic Design & Multimedia, Web Dev & Programming, Digital Skills & Freelancing | `spnwOfficialCoursesData.ts` (preserves `#section-computer-it`, `#section-graphic-designing`, `#section-web-development`, `#section-digital-skills`) |
| `/courses/tuition` | Public Page | Yes (`0.85`) | Academic tuition coaching & Handwriting / Calligraphy courses | `spnwOfficialCoursesData.ts` (preserves `#section-tuition-classes`, `#section-calligraphy-handwriting`) |
| `/courses/:slug` | Redirect | No | Non-category slugs redirect (`307`) to `/courses` | `next.config.ts` (untouched) |
| `/admissions` | Redirect | No | Redirects to `/courses` | `src/app/admissions/page.tsx` (preserved) |
| `/teachers` | Public Page | Yes (`0.8`) | Full directory: Leadership/Directors, Male Faculty, Female Faculty + profile & bio modals | `GET /api/teachers` with static fallback (`teachersData.ts`) |
| `/trainers` | Public Page | Yes (alias) | Alternate URL rendering `TeachersPageMain` (keeps `ensureTeachersSheet()` call untouched) | Same as `/teachers` |
| `/gallery` | Public Page | Yes (`0.75`) | Categorized campus photo archive, filter tabs, Load More (12/step), accessible lightbox | `GET /api/gallery` merged with `galleryData.ts` |
| `/testimonials` | Public Page | Yes (`0.75`) | Approved student reviews + public `Write a Review` submission modal (pending moderation) | `GET /api/testimonials`, `POST /api/testimonials/submit` |
| `/contact` | Public Page | Yes (`0.85`) | Inquiry form (saves to DB + WhatsApp deep link), campus address, hours, map embed (`#map-section`), FAQs | `POST /api/enquiries` + Google Maps embed |
| `/privacy-policy` | Public Page | Yes (`0.3`) | Data collection, use, confidentiality, and contact notice | Static verified legal content |
| `/terms` | Public Page | Yes (`0.3`) | Attendance, discipline, lab safety, fees & certification rules | Static verified legal content |
| `/teacher-attendance` | Staff Portal | No (`noindex`, disallowed) | Mobile-first teacher kiosk: teacher select, PIN login, PKT live clock, arrival/departure + optional GPS, correction requests, leave requests | `/api/attendance/public/*` |
| `/admin/login` | Admin Auth | No (`noindex`, disallowed) | Administrator sign-in screen | `POST /api/auth/login` |
| `/admin` | Admin Console | No (`noindex`, disallowed) | 7-tab management dashboard + 6 attendance sub-tabs | `/api/dashboard/*`, `/api/teachers/*`, `/api/gallery/*`, `/api/testimonials/*`, `/api/enquiries/*`, `/api/auth/*`, `/api/admin/attendance/*` |
| `/robots.txt`, `/sitemap.xml` | SEO Metadata | — | Crawl rules (`/admin`, `/teacher-attendance` disallowed) & canonical sitemap | `src/app/robots.ts`, `src/app/sitemap.ts` |
| `/api/*` | Protected | — | `contact`, `admissions` (410), `admin/directors` (410), `admin/instructors` (410) | **Untouched** |

---

## 3. Page-by-Page Layout Architecture

Each page uses a distinct layout suited to its content — avoiding repetitive rounded card grids.

### 3.1 Global Chrome (Header, Footer, Utilities)
- **Header (`Navbar`)**:
  - Slim deep-navy utility bar (`#0E233E`, height ~34px, hidden on compact mobile where details sit in drawer): hours (`Mon–Sat · 2:00 PM – 8:00 PM`), phone link (`03361325672`), location short text (`Hayatabad, Peshawar`), quiet right link to `Teacher Attendance`.
  - Primary navigation bar on Warm Chalk (`#FBF9F5`) with `1px solid #DDD6C7` bottom rule, sticky with crisp solid backing (no heavy blur):
    - Left: Authentic crest logo (`48px`–`52px` cleanly framed on light ground) + `SPNW Educational Palace` wordmark (`Source Serif 4`) & quiet subtitle.
    - Center/Right: `About`, `Courses`, `Teachers`, `Gallery`, `Testimonials`, `Contact` (sentence case, single-row `whitespace-nowrap`, brass underline on active route). **Remove the noisy `"Featured"` pill badge on Courses.**
    - Right action: One sharp rectangular primary CTA button (`Inquire`, or approved CTA label) opening `EnrollmentModal`.
  - Mobile (`<1024px`): Clean full-height accessible slide-over drawer with `useAccessibleOverlay` focus trap, course links, hours, phone, WhatsApp, and CTA.
- **Footer**: Deep Collegiate Navy (`#0E233E`), zero blur blobs/glows:
  - 4 clean columns separated by generous gutters: (1) Crest + verified institute summary + restrained monochrome social links; (2) Navigation (incl. `Teacher Attendance`); (3) Disciplines (all 8 `#section-*` deep links preserved); (4) Contact details + conditional Campus Location block on `/about` & `/contact` (or all pages if user approves — confirm in Step 4!).
  - Quiet bottom bar: copyright (dynamic or current year — confirm), `Privacy Policy`, `Terms & Conditions`, `Admin Portal`.
- **Global Floating Controls**:
  - `FloatingWhatsapp`: Calm solid button (no `animate-ping` ring!), positioned bottom-right, hidden while mobile menu is open, clear `aria-label`.
  - `AiAdvisor`: Toned-down rectangular/circular understated `Study Help` button (no bot sparkle/ping dot!). Local verified knowledge base (English + Roman Urdu) stays 100% intact. *(Open question: keep both floating buttons or consolidate?)*
  - `ScrollToTop`: Appears after scroll threshold (`640px` mobile / `400px` desktop), never overlaps hero controls.
- **Special Route Layout Chrome**: `/teacher-attendance`, `/admin`, and `/admin/login` keep streamlined usability (and no distracting public floating widgets overlapping PIN pad / admin tables).

### 3.2 Homepage (`/`) — Editorial Prospectus Rhythm
1. **Hero (Editorial Split Cover — No Dark Scrim Over Faces, No 3D Book)**:
   - Left (`lg:col-span-5`): Small brass-ruled eyebrow (`Est. May 2003 · Hayatabad, Peshawar`), `Source Serif 4` `<h1>`, concise 2-line factual statement, 1 sharp primary button (`Explore Courses` or approved CTA), 1 underlined text link (`Watch campus film` → opens `VideoModal`).
   - Right (`lg:col-span-7`): Crisp uncropped `4:3` authentic SPNW graduation photo (`hero1.webp` priority/preload + `fetchPriority="high"`, manual Prev/Next + `01 / 03` hairline caption switcher for `hero2.webp`, `hero3.webp` — **no forced auto-rotation** or gentle opt-in play/pause with `prefers-reduced-motion`). Caption underneath describes the real ceremony.
2. **Institutional Ledger (Warm Stone `#F2EEE6` Horizontal Band)**:
   - 4 typographic entries separated by vertical hairline dividers (`May 2003` Established · `8` Programme Areas · dynamic verified Course/Exam count · dynamic verified Leadership & Faculty count). No icon boxes, no fake stats.
3. **Academic Divisions (Asymmetric Editorial Index — Not 3 Identical Cards)**:
   - Lead feature band: **English Language & Exam Preparation** (`7` cols photo `english-language.webp` + `5` cols copy, concise progression `Beginner → C2` + international exams, underlined link → `/courses/english`).
   - Ruled 2-column split below: **Computer & Information Technology** (`program-computer.webp` + summary + link → `/courses/computer`) | **Tuition Classes & Calligraphy** (`tuition-classes.webp` + summary + link → `/courses/tuition`).
   - Ruled single-line advisory strip: Guidance text + link to `/courses` and WhatsApp chat.
4. **Heritage & Campus (`#0E233E` Deep Navy Band — Single Dark Anchor Section)**:
   - Framed portrait exterior photo (`about-building.webp` with crisp caption underneath, no floating pills) + Founder/Chairman narrative (since May 2003, Mr. Rahmat Ullah) + 4 concise institutional pillars laid out as hairline-ruled rows (not boxed icon cards) + link to `/about`.
5. **Why Families Choose SPNW (Two-Column Sticky Editorial List on `#FBF9F5`)**:
   - Left sticky serif heading + brass rule; Right numbered list (`01`–`05`) with `1px` parchment dividers and bold opening phrases (`2:00 PM – 8:00 PM` timings verified).
6. **Leadership Spotlight (Warm Chalk/Stone Portrait Row)**:
   - Frameless portraits (`object-cover` respecting `cropCoordinates`) with serif name, small-caps role label, department line, and underlined `Read biography` button opening `LeadershipBiographyModal`. First row highlights Chairman/MD/Supervisor + second row cleanly aligned (no awkward orphaned card styling). Single ruled link strip to `/teachers`. Loaded live from `/api/teachers?facultyGroup=director` with static fallback.
7. **Student Voices (Editorial Pull-Quote Spread on `#F2EEE6`)**:
   - Replaces identical dark rounded star cards: 1 large serif pull-quote feature (left) + 2 stacked hairline-separated quotes (right), honest text rating (`5 / 5`) rather than bright badge pills. Full loading skeleton, empty state, and error+retry states preserved from `/api/testimonials?featured=true`. Link to `/testimonials`.
8. **Campus Life Essay (Asymmetric Photo Grid on `#FBF9F5`)**:
   - 1 large featured photo (`7` cols) + 2 stacked secondary photos (`5` cols), followed by a 3-up horizontal strip underneath. Borderless photography with crisp captions *below* each frame (zero overlays on faces). Clicking opens accessible lightbox; link to `/gallery`. Loaded from `/api/gallery?featured=true&limit=6` with fallback.
9. **Admissions Questions & Visiting Hours (Split Accordion on `#F2EEE6`)**:
   - Left: Headings, campus hours (`Mon–Sat, 2:00 PM – 8:00 PM`), address, direct link to `/contact`.
   - Right: 6-item hairline-ruled accessible accordion (`academyFAQs`).

### 3.3 About (`/about`)
- **Masthead Band**: Plain typographic + breadcrumb header on warm stone/chalk beside a crisp framed campus building photo (no glowing orbs, no angled SVG stripes!).
- **Institutional Story (Editorial Two-Column Magazine Read)**: Left sticky framed classroom photo (`29.jpeg` with fallback) + caption; Right readable `65ch` prose column (`Source Serif 4` drop-style lead or opening line, crisp bullet list of 4 core pillars, Chairman Mr. Rahmat Ullah mention, concluding motto rule).
- **Vision & Mission (Ruled Two-Column Folio)**: Side-by-side clean typographic columns separated by a vertical hairline rule — **no giant floating rocket/eye badges, no SVG waves, no world-map silhouette watermark.**
- **Core Values (Clean 2×3 Hairline Index Grid on `#0E233E`)**: Minimal numbered values (`01 Excellence` → `06 Inclusivity`) with crisp thin brass index rules — zero glowing cards, zero excess icons.

### 3.4 Courses Hub (`/courses`)
- **Editorial Header**: Clean title + lead paragraph paired with **real SPNW classroom photography** (replaces cartoon stacked-books SVG `CoursesHeroVisuals.tsx` and curved SVG wave!).
- **Three Division Chapters**: Stacked wide horizontal alternating bands (Photo left/text right, text left/photo right, photo left/text right) instead of 3 identical vertical icon-badge cards — each showing tagline, concise overview, 3 key offerings, and direct link to `/courses/english`, `/courses/computer`, or `/courses/tuition`.
- **Closing Advisory Strip**: Clean horizontal deep-navy band with real invitation to inquire (`/contact` or `EnrollmentModal`).

### 3.5 Course Category Pages (`/courses/english`, `/courses/computer`, `/courses/tuition`)
- **Consistent Editorial Subpage Masthead**: Clean breadcrumb + division switcher underline tabs (`English` · `Computer & IT` · `Tuition & Calligraphy`) + split headline/photo banner (real photography, faces uncropped).
- **Interactive On-Page Section Jump Bar** (horizontal anchor links matching existing `#section-*` IDs so Footer deep links continue working seamlessly).
- **English (`/courses/english`)**:
  - Level Progression Table/Ledger (`Beginner`, `Intermediate`, `Advanced`, `Upper Advanced`) in crisp hairline-bordered columns instead of nested rounded boxes.
  - Course Catalogue displayed as **compact horizontal curriculum rows / structured editorial grid** with image thumbnail (respecting aspect ratio, `object-contain` for book covers!), expand/collapse details inline, `View Details` (`CourseDetailModal`), and `Inquire` (`EnrollmentModal` pre-populated with exact program resolution via `resolveAdmissionProgram`).
  - International Exams (`#section-examination-preparation`): Honest disclaimer box (left brass border) + structured exam index grid (IELTS, PTE, Duolingo, TOEFL, etc.) with expandable test format & inquiry CTA.
- **Computer (`/courses/computer`)**:
  - Track index (`Basic Computer`, `MS Office`, `IT Diplomas`, `Graphic Designing & Multimedia`, `Web Development & Programming`, `Digital Skills & Freelancing`).
  - Each `#section-*` opens with a split editorial intro + clean structured curriculum listing + `Why Choose` hairline checklist.
- **Tuition & Calligraphy (`/courses/tuition`)**:
  - `#section-tuition-classes`: Split narrative + key support highlights + dark navy inquiry sidebar (pending confirmation of exact grade/class levels!).
  - `#section-calligraphy-handwriting`: Split editorial intro + English/Urdu calligraphy & handwriting course catalog with modals.

### 3.6 Teachers & Leadership (`/teachers` & `/trainers`)
- **Header**: Dignified typographic masthead + quick jump links (`Leadership` · `Male Faculty` · `Female Faculty`) + live verified counts (no placeholder profiles!).
- **Leadership Section**: Larger editorial portrait grid (`object-cover`, `cropCoordinates`) with serif names, small-caps designations, departments, and `Read biography` (`LeadershipBiographyModal`).
- **Faculty Directory (`Male Faculty` & `Female Faculty`)**: Optional live category filter (`All` · `English` · `Computer & IT` · `Special Skills`) + clean hairline-framed portrait directory (4 cols xl / 3 lg / 2 sm / 1 xs) with **photo**, name, role, specialty text, and `View profile` (`TeacherProfileModal`). Replaces rainbow specialty badges with understated typography.
- **Clean Missing-Photo Fallback**: Monogram / neutral paper frame with subtle initials (`Photo coming soon`), zero heavy gradient boxes.

### 3.7 Gallery (`/gallery`)
- **Header**: Compact editorial banner with real featured photo (full-bleed safe framing).
- **Filter Bar**: Crisp underline tab strip (`All` · `Classrooms` · `Campus` · `Events` · `Students` · `Faculty`) with item counts — no chunky pill stacks.
- **Editorial Archive Grid**: Pure borderless responsive photography grid (`4:3` or `aspect-[4/3]`, subtle hover underline on title below photo, zero text plastered over faces!), `Load More` button (`12` per step), and accessible keyboard/touch `Lightbox` (`ArrowLeft`/`ArrowRight`/`Escape`, focus return via `useAccessibleOverlay`). Deduplication logic for `apiItems` + `staticGalleryItems` preserved intact.

### 3.8 Testimonials (`/testimonials`)
- **Header**: Clean split masthead with authentic awards photo (`24.jpeg`) + `Write a Review` button (`WriteReviewModal`).
- **Reviews Ledger**: Editorial masonry/2-column-or-3-column quote wall with crisp top hairline rule, quote in `Source Serif 4`, author attribution, monogram fallback for missing portraits, course label, numeric rating (`5 / 5`). Full loading, error+retry, and empty states preserved. Only `approved` + active reviews rendered publicly.

### 3.9 Contact (`/contact`)
- **Header**: Calm editorial title + concise intro + quick hours/phone line (no neon glows or floating sparkle pills).
- **Primary Split Workspace**:
  - Left (`lg:col-span-7`): Crisp white inquiry form sheet (`Full Name`, `Email`, `Phone`, `Subject` select, `Message`) with visible inline validation, accessible error summary (`role="alert"`), loading state, confirmation screen with returned `directWhatsAppUrl`.
  - Right (`lg:col-span-5`): Vertical contact ledger along hairline rules (`Phone`, `WhatsApp`, `Email`, `Campus Hours`, `Official Address`), Google Maps embed (`#map-section`) + `Get Directions` link.
- **Visit & Admissions FAQ**: Hairline accordion at page bottom (using Contact's 5 verified FAQs).

### 3.10 Legal Pages (`/privacy-policy`, `/terms`)
- **Classic Document Layout**: Narrow `max-w-3xl` editorial reading column on Warm Chalk (`#FBF9F5`) with breadcrumb, last-updated metadata, numbered serif headings, crisp list typography, and subtle footer return link.

### 3.11 Teacher Attendance Kiosk (`/teacher-attendance`)
- **Dedicated Clean Shell (No distracting marketing chrome clutter / floating chat widgets on top of keypad)**.
- **Step 1 — Directory Selection**: Live PKT clock (`Asia/Karachi`, hydrated client-side to prevent mismatch), search input, clean hairline grid of active teachers (`TeacherAvatar`, name, role/department). Error/retry and empty states.
- **Step 2 — PIN Entry**: Large tactile high-contrast keypad (`min-h-14` buttons, `tabular-nums`, keyboard digit support + backspace), clear attempt/lockout feedback (`429`/error messages), optional privacy reassurance.
- **Step 3 — Teacher Session Dashboard**:
  - Live status banner (`AttendanceStatusBadge`), scheduled shift timings, today's arrival/departure timestamps, optional GPS verification note (gracefully handles permission denial/timeout — never blocks!).
  - Clear primary `Mark Arrival` / `Mark Departure` actions (disabled states + confirmations + error alerts).
  - Toggleable `Correction Request` form (missed punch / forgotten check-out) + pending list with `Cancel` action.
  - Toggleable `Leave Request` form (start/end date + reason) + pending list with `Cancel` action.
  - Explicit `Sign Out / Switch Teacher` action clearing kiosk session token.

### 3.12 Admin Login (`/admin/login`) & Admin Dashboard (`/admin`)
- **Restyled to Heritage Operational Precision** (calm, legible, high-density tabular clarity — zero marketing flourish):
  - **`/admin/login`**: Centered crisp white form sheet on `#0E233E` flat ground (no blurred orbs!), crest logo, email + password inputs, accessible error banner, loading submit button, link back to public website.
  - **`/admin` Shell**: Clean top bar showing signed-in admin name, email, role badge (`super_admin` / `admin`), `Refresh`, and `Sign Out`; crisp underline tab strip with pending-count badges (`Testimonials`, `Enquiries`, `Corrections`, `Leaves`):
    1. **Overview**: 4 flat hairline KPI tiles (Teachers & Directors, Gallery Photos, Testimonials + pending, Enquiries + new) + Recent Enquiries table + System Health status row (MongoDB Atlas connection status & DB name, Cloudinary configured status).
    2. **Teachers**: Search/filter table, Add/Edit modal (with multipart photo upload, `cropCoordinates`, `facultyGroup`, `category`, `displayOrder`, `isActive`, full biography), Delete confirmation, Attendance link diagnostics & sync indicator (`metadata_mismatch`, `duplicate_links`, `public_teacher_deactivated`, `attendance_archived`).
    3. **Attendance** (6 sub-tabs + link to `/teacher-attendance` in new tab):
       - *Daily Attendance*: Date picker (PKT default), overview counts, daily status table, manual `Confirm Absent`, `Correct Attendance`, `Manual GPS Exception`, and open teacher history modal.
       - *Teachers & PINs*: Add/Edit attendance teacher (photo upload), `Import Public Teachers`, `Reset PIN`, `Toggle Active`, Delete, History modal.
       - *Correction Requests*: Filterable list + Approve/Reject review dialog with notes.
       - *Leave Requests*: Filterable list + Approve/Reject review + Cancellation review dialogs.
       - *Reports & Export*: Monthly summary / date-range reports table + CSV export download (`GET /admin/attendance/reports/export`).
       - *Audit History*: Chronological audit log table + Attendance Settings panel (`PATCH /admin/attendance/settings`).
    4. **Gallery**: Category/status filters, search, single + **bulk upload** (`POST /gallery/bulk`), edit modal (featured toggle, active toggle, display order), delete, full lightbox preview.
    5. **Testimonials**: Status filter tabs (`all`, `pending`, `approved`, `rejected`), approve/reject quick actions (`PATCH /testimonials/:id/status`), add/edit modal with optional photo upload, featured toggle, delete.
    6. **Enquiries**: Status filter (`all`, `new`, `in_progress`, `resolved`, `archived`), search, paginated table (12/page), manage modal (status + `adminNotes`), delete.
    7. **Security**: Change Password form (`PUT /auth/change-password`) + Register New Admin form (`super_admin` only — `POST /auth/register`).

---

## 4. Design System Tokens

### 4.1 Palette (WCAG 2.2 AA/AAA Verified)
| Token | Hex | Usage | Verified Contrast |
|---|---|---|---|
| `--color-navy` | `#0E233E` | Primary brand dark, headers on light, deep footer/heritage band, primary buttons | `15.03:1` vs Chalk (AAA) |
| `--color-navy-mid` | `#1B365D` | Hover state for navy buttons, dark-band hairline dividers | High contrast w/ Chalk |
| `--color-paper` | `#FBF9F5` | Default page canvas (warm academic chalk) | — |
| `--color-stone` | `#F2EEE6` | Alternate calm band background | — |
| `--color-surface` | `#FFFFFF` | Forms, modals, admin tables, crisp sheets | — |
| `--color-ink` | `#1F2933` | Primary body copy | `14.03:1` on Chalk (AAA) |
| `--color-muted` | `#52606D` | Captions, metadata, helper copy | `6.14:1` on Chalk / `5.58:1` on Stone (AA) |
| `--color-rule` | `#DDD6C7` | All `1px` structural hairline borders & dividers | Decorative structural rule |
| `--color-brass` | `#855F16` | Accent text, active underlines, eyebrows, numbers on light | `5.48:1` Chalk / `5.76:1` White / `4.98:1` Stone (AA) |
| `--color-crest-gold` | `#E0B85E` | Accent text, rules, primary button fill *on deep navy only* | `8.42:1` vs `#0E233E` (AAA) |
| `--color-navy-soft` | `#D6DCE5` | Body copy on deep navy bands | `11.46:1` vs `#0E233E` (AAA) |
| `--color-status-ok` | `#1E6B4B` | Approved / Present / Connected (w/ white text) | `6.44:1` (AA) |
| `--color-status-warn` | `#9A5B13` | Pending / Late / Warning (w/ white text) | `5.41:1` (AA) |
| `--color-status-err` | `#A32D2D` | Error / Absent / Rejected (w/ white text) | `7.07:1` (AAA) |
| `--color-status-info` | `#245580` | In Progress / Leave / Neutral info (w/ white text) | `7.82:1` (AAA) |

*(Consolidates the current repo's conflicting navies `#061D35` / `#0B1B3D` / `#0B1F3A` and golds `#F5B83D` / `#F5C542` / `#D4AF37` into ONE unified palette.)*

### 4.2 Typography (`next/font/google`, zero extra CDN calls)
- **Display / Headings (`--font-serif`)**: `Source Serif 4` (variable, weights `400–700`, `display: 'swap'`, normal + italic for pull quotes).
- **Body / UI / Tables (`--font-sans`)**: `Source Sans 3` (variable, weights `400–700`, `display: 'swap'`, `tabular-nums` for ledger counts, clocks, dates, and admin tables).
- Fixes current `tailwind.config.ts` / `globals.css` bug where `font-sans`, `font-serif`, and `font-mono` are all overridden to `Arial, Helvetica, sans-serif`.
- Fluid type scale:
  - `h1` (Hero): `clamp(2.15rem, 3.8vw, 3.5rem)`, line-height `1.1`, tracking `-0.02em`.
  - `h1` (Inner page): `clamp(1.9rem, 3vw, 2.75rem)`, line-height `1.15`.
  - `h2` (Section): `clamp(1.6rem, 2.4vw, 2.25rem)`, line-height `1.18`.
  - `h3`: `1.25rem`–`1.4rem`, line-height `1.3`.
  - Body: `1rem` (`16px` minimum!), line-height `1.65`, measure capped at `65ch` for narrative prose.
  - Eyebrow / Meta: `0.75rem` (`12px` minimum readable floor — avoid tiny `9px`–`10px` labels!), uppercase tracking `0.14em`.

### 4.3 Spacing, Grid, Shape & Motion
- **Container**: `max-w-[1280px]`, horizontal padding `px-4 sm:px-6 lg:px-10`.
- **Grid**: 12-column CSS grid, `gap-6 lg:gap-10`.
- **Section Rhythm**: `py-16 sm:py-20 lg:py-24` (dense functional pages/admin tighter at `py-8 sm:py-12`).
- **Radii**: Architectural crisp corners — `rounded-[2px]` to `rounded-[4px]` on buttons, inputs, modals, and frames; sharp `0px` on full-bleed photos and ruled lists; circular `rounded-full` reserved strictly for avatar monograms & small close buttons if appropriate.
- **Elevation**: Flat by default using `1px` hairline rules (`border-[#DDD6C7]`). Modals/drawers use a single soft functional shadow (`0 16px 48px rgba(14,35,62,0.18)`). Zero glow shadows.
- **Motion**: CSS-only subtle `150–220ms` ease transitions for hover underline, accordion disclosure, modal fade, and focus states. Remove `framer-motion` scroll-reveal choreography on public pages (or limit strictly to zero-layout-shift transitions), remove `Hero3DScene` / `three` completely, remove all `animate-ping` / `animate-pulse` decorative dots (only keep subtle loading skeletons). Honor `prefers-reduced-motion: reduce`.

---

## 5. Component Architecture (Proposed Clean Structure)

- `src/components/layout/`: `SiteHeader.tsx` (utility bar + nav), `MobileMenu.tsx`, `SiteFooter.tsx`, `PageMasthead.tsx` (reusable clean breadcrumb + title + optional split photo), `PublicFloatingControls.tsx` (suppressed on `/admin*` and `/teacher-attendance`).
- `src/components/ui/`: Clean minimal primitives built for the design system: `Button.tsx`, `Input.tsx`, `Select.tsx`, `Textarea.tsx`, `Modal.tsx` (using `useAccessibleOverlay`), `Accordion.tsx`, `SectionRule.tsx` (eyebrow + serif heading), `StatusBadge.tsx`, `ScrollToTop.tsx`.
- `src/components/home/`: `HeroEditorial.tsx`, `FactsLedger.tsx`, `AcademicDivisions.tsx`, `HeritageBand.tsx`, `WhyChooseList.tsx`, `LeadershipSpotlight.tsx`, `StudentVoices.tsx`, `CampusLifeEssay.tsx`, `HomeFAQ.tsx`, `DeferredHomeSections.tsx`.
- `src/components/about/`: `AboutMasthead.tsx`, `InstitutionalStory.tsx`, `VisionMissionFolio.tsx`, `CoreValuesLedger.tsx`.
- `src/components/courses/`: `CoursesHubMain.tsx`, `CourseCatalogShared.tsx` (rebuilt editorial rows/modals), `EnglishCoursesPageMain.tsx`, `ComputerCoursesPageMain.tsx`, `TuitionCoursesPageMain.tsx`.
- `src/components/teachers/`: `TeachersPageMain.tsx`, `TeacherProfileModal.tsx`, `LeadershipBiographyModal.tsx`.
- `src/components/gallery/`: `GalleryPageMain.tsx` (with integrated accessible lightbox).
- `src/components/testimonials/`: `TestimonialsGrid.tsx`, `TestimonialEntry.tsx`, `WriteReviewButton.tsx`, `WriteReviewModal.tsx`.
- `src/components/contact/`: `ContactPageMain.tsx`, `LocationSection.tsx`.
- `src/components/modals/`: `EnrollmentModal.tsx`, `VideoModal.tsx`.
- `src/components/ai/`: `AiAdvisor.tsx` (understated trigger + clean chat drawer using `src/data/instituteData.ts`).
- `src/components/attendance/`: `TeacherAttendancePortal.tsx` (restyled, zero business-logic drift).
- `src/components/admin/`: `AdminDashboardMain.tsx`, `AdminTeachersPanel.tsx`, `AdminGalleryPanel.tsx`, `AdminTestimonialsPanel.tsx`, `AdminEnquiriesPanel.tsx`, `AdminSecurityPanel.tsx`, and `attendance/*` (all 7 files restyled, zero API drift).
- **Protected Unchanged Logic**: `src/services/*`, `src/types/*`, `src/context/AuthContext.tsx`, `src/hooks/useAccessibleOverlay.ts`, `src/hooks/useMobileMenuOpen.ts`, `src/hooks/useScrollPosition.ts`, `src/lib/constants.ts`, `src/lib/validations.ts`, `src/lib/testimonials.ts`, `src/lib/ensureTeachersSheet.ts`, `src/utils/*`, `src/data/academy.ts`, `src/data/faqs.ts`, `src/data/galleryData.ts`, `src/data/homeLeadershipData.ts`, `src/data/instituteData.ts`, `src/data/navigation.ts`, `src/data/spnwOfficialCoursesData.ts`, `src/data/teachersData.ts`.

---

## 6. Forms & Validation Matrix

| Form | Fields & Client Rules | Submission Target | Confirmation / Post-Submit |
|---|---|---|---|
| **Course Inquiry Modal** (`EnrollmentModal`) | Full Name*, Phone/WhatsApp*, Program* (17 exact `admissionProgramOptions`, auto-mapped via `resolveAdmissionProgram`), optional notes; displays timings (`2:00 PM – 8:00 PM, Mon–Sat`) | `POST /api/enquiries` (`source: 'enrollment-modal'`) | Confirmation message + pre-filled WhatsApp chat link + Close |
| **Contact Form** (`ContactPageMain`) | Full Name* (≥3 chars), Email* (valid format), Phone (optional), Subject*, Message* (≥10 chars) | `POST /api/enquiries` (`source: 'contact'`) | Success panel + returned `directWhatsAppUrl` button |
| **Write a Review** (`WriteReviewModal`) | Name*, Course* (suggestions list), Rating* (`1–5`), Quote*, hidden honeypot (`website`) | `POST /api/testimonials/submit` | Notice that review is pending admin approval before publishing |
| **Admin Login** | Email*, Password* | `POST /api/auth/login` | Redirects to `/admin` |
| **Admin CRUD Forms** | Teachers (multipart photo), Attendance Teachers (multipart photo + PIN), Gallery (single & bulk), Testimonials (multipart photo), Enquiries (status + notes), Settings, Change Password, Register Admin (`super_admin`) | Protected `/api/*` endpoints | Inline toast/banner + list refresh + dashboard overview refresh |
| **Teacher Attendance Kiosk** | Teacher selection, numeric PIN*, Arrival/Departure (optional GPS), Correction Request (date/record, time, reason), Leave Request (start, end, reason) | `/api/attendance/public/*` | Live status update + confirmation banner + history list refresh |

---

## 7. Required UI States

Every dynamic section and form must implement all applicable states clearly:

| State | Visual & Accessible Handling |
|---|---|
| **Loading** | Dimension-matched warm-stone skeletons (preserving layout height to prevent CLS `0.00`), `aria-busy="true"`, concise screen-reader labels. |
| **Empty** | Calm hairline-framed message with honest copy (e.g., no approved reviews yet, no featured gallery items selected, no enquiries matching filter) + useful next action. |
| **Network / API Error** | Clear `role="alert"` inline message explaining the issue + `Try Again` button. On public Leadership / Gallery / Teachers fallback sections, gracefully fall back to verified static datasets where existing code does so (`Testimonials` never uses fake fallback quotes — stays empty/error!). |
| **Validation Error** | Inline field-level error message linked via `aria-describedby` + `aria-invalid="true"`; focus moves to first invalid field on submit. |
| **Submitting / Disabled** | Disabled button with concise label (`Sending...`, `Signing in...`) preventing double-submission. |
| **Success** | Crisp forest-green bordered notice (`role="status"`), reset/close actions, WhatsApp link where returned. |
| **Broken Media / Video** | Image `onError` swaps to fallback or clean neutral paper frame with `Photo unavailable`; video `onError` shows inline `Retry` button. |
| **Pending Moderation** | Explicit badge/message for pending testimonials, correction requests, and leave requests (`#9A5B13` ochre). |

---

## 8. API Connections & Backend Contract Map

Base URL: `process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'` via `src/services/api.ts` (`credentials: 'include'` + `Authorization: Bearer` from `sessionStorage['spnw_admin_token']`).

- `authService`: `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`, `POST /auth/register`, `PUT /auth/change-password`
- `dashboardService`: `GET /dashboard/overview`
- `teachersService`: `GET /teachers`, `POST /teachers`, `PUT /teachers/:id`, `DELETE /teachers/:id` (supports multipart photo upload & attendance sync diagnostics)
- `galleryService`: `GET /gallery`, `POST /gallery`, `POST /gallery/bulk`, `PUT /gallery/:id`, `DELETE /gallery/:id`
- `testimonialsService`: `GET /testimonials`, `POST /testimonials/submit`, `POST /testimonials`, `PUT /testimonials/:id`, `PATCH /testimonials/:id/status`, `DELETE /testimonials/:id`
- `enquiriesService`: `POST /enquiries`, `GET /enquiries`, `PATCH/PUT /enquiries/:id`, `DELETE /enquiries/:id`
- `attendancePublicService`: `GET /attendance/public/teachers`, `POST /attendance/public/verify-pin`, `GET /attendance/public/my-status`, `POST /attendance/public/arrival`, `POST /attendance/public/departure`, `POST /attendance/public/correction-requests`, `PATCH /attendance/public/correction-requests/:id/cancel`, `POST /attendance/public/leave-requests`, `PATCH /attendance/public/leave-requests/:id/cancel`
- `attendanceAdminService`: `GET /admin/attendance/overview`, `GET /admin/attendance/daily`, `GET /admin/attendance/monthly-summary`, `GET/POST /admin/attendance/teachers`, `POST /admin/attendance/teachers/import-public`, `PATCH/DELETE /admin/attendance/teachers/:id`, `PATCH /admin/attendance/teachers/:id/reset-pin`, `PATCH /admin/attendance/teachers/:id/toggle-active`, `GET /admin/attendance/teachers/:id/history`, `POST /admin/attendance/confirm-absent`, `POST /admin/attendance/correct`, `POST /admin/attendance/manual-gps-exception`, `GET /admin/attendance/correction-requests`, `PATCH /admin/attendance/correction-requests/:id/review`, `GET /admin/attendance/leave-requests`, `PATCH /admin/attendance/leave-requests/:id/review`, `PATCH /admin/attendance/leave-requests/:id/cancellation-review`, `GET /admin/attendance/reports`, `GET /admin/attendance/reports/export`, `GET /admin/attendance/audit-logs`, `GET/PATCH /admin/attendance/settings`
- Next.js server handlers (`src/app/api/*`): `POST /api/contact`, `/api/admissions` (`410`), `/api/admin/directors` (`410`), `/api/admin/instructors` (`410`) — **untouched**.

---

## 9. Responsiveness Strategy

- Mobile-first breakpoints: `320px` (compact phone sanity), `375px` (iPhone mobile baseline), `640px` (`sm`), `768px` (`md`), `1024px` (`lg`), `1280px` (`xl`), `1440px+` (wide desktop max-width container centered with calm margins).
- Zero horizontal overflow (`overflow-x: clip` carefully applied without breaking `position: sticky`).
- Tables in Admin (`Enquiries`, `Teachers`, `Daily Attendance`, `Reports`, `Audit Logs`) wrap cleanly in `overflow-x-auto` containers with sticky primary column / readable card collapse where helpful on narrow screens.
- Hero, Leadership, Courses, and Gallery photos retain uncropped faces at every breakpoint via calibrated aspect ratios and `object-position` / `cropCoordinates`.
- Mobile sticky header kept compact (`≤ 68px` tall); floating controls cleared cleanly above bottom edge and hidden during open drawer.

---

## 10. Accessibility Plan (WCAG 2.2 AA Target)

1. **Document Direction Fix**: Change `<html lang="en" dir="rtl">` + `<body dir="ltr">` (left-scrollbar hack) to standard **`<html lang="en" dir="ltr">`** pending user confirmation (improves assistive tech & browser scroll behavior).
2. **Color Contrast**: Every text/UI pair ≥ `4.5:1` normal text and ≥ `3:1` large text/UI components (see Section 4.1 verified ratios).
3. **Keyboard & Focus**: Visible high-contrast `2px solid #0E233E` (on light) / `#E0B85E` (on dark) `:focus-visible` outlines with `2px` offset (`2.4.11 Focus Not Obscured` via `scroll-mt-*` sticky-header clearance). Skip-to-content link first in tab order.
4. **Target Size (`2.5.8`)**: All interactive controls ≥ `24×24px`; primary buttons, nav items, modal close, and kiosk PIN keypad buttons ≥ `44×44px`.
5. **Semantics & ARIA**: One `<h1>` per page, logical heading outline (`h1` → `h2` → `h3`), landmark regions (`<header>`, `<nav aria-label="...">`, `<main id="main-content">`, `<footer>`), `aria-current="page"` on active nav links/breadcrumbs, `<address>` for campus location, `role="dialog" aria-modal="true"` with focus trap & focus return (`useAccessibleOverlay`), `aria-live="polite"` for carousel/filter status updates.
6. **Forms (`3.3.1`, `3.3.2`, `3.3.3`)**: Explicit `<label htmlFor>`, `autocomplete` tokens where applicable (`name`, `email`, `tel`), inline error text linked via `aria-describedby`.
7. **Media & Motion**: Descriptive meaningful `alt` text on all photographs; decorative hairline rules `aria-hidden="true"`; `prefers-reduced-motion: reduce` respected globally; **no auto-advancing hero carousel by default** (`2.2.2 Pause, Stop, Hide`).

---

## 11. SEO & Structured Data Plan

- Preserve `metadataBase`, `title.template` (`%s | SPNW Educational Palace`), per-route canonical URLs (`SITE_URL`), OpenGraph (`/images/og-campus-1200x630.jpg`), Twitter cards, favicon/apple-touch-icon.
- Preserve JSON-LD `EducationalOrganization` + `LocalBusiness` on root layout and `ContactPage` on `/contact` (sanitize `<` → `\u003c`).
- Preserve `robots.ts` (`disallow: ['/admin', '/teacher-attendance']`) and `sitemap.ts` with all 12 public indexed routes.
- Maintain `robots: { index: false, follow: false }` on `/admin`, `/admin/login`, and `/teacher-attendance`.
- Descriptive semantic HTML so search crawlers index key programmes, leadership names, location, and FAQs cleanly on SSR HTML (avoid hiding critical content behind unnecessary `ssr: false` where lightweight SSR works).

---

## 12. Performance & Lighthouse 90+ Mobile Plan

- **Remove `three` / `Hero3DScene` WebGL bundle** (pending user approval — eliminates heavy JS parsing & GPU overhead on mobile!).
- **Single Hero LCP Image**: Render `hero1.webp` via `next/image` with `preload` / `fetchPriority="high"`, accurate `sizes`, zero JS animation gating opacity from `0` on initial paint.
- **Avoid heavy `framer-motion` on public pages**: Replace simple reveals/transitions with crisp CSS transitions so mobile hydration bundle stays tiny and INP stays crisp.
- **Self-Hosted `next/font/google`**: Load only `Source Serif 4` and `Source Sans 3` variable subsets (`latin`, `display: 'swap'`), eliminating Arial overrides and extra font flashes.
- **Explicit Aspect Ratios & Reserved Skeleton Heights**: Target CLS `< 0.05`.
- **Clean CSS**: Drop `blur-3xl` glow divs, radial overlays, and infinite `@keyframes` animations.
- **Responsive Image Optimization**: Pass calibrated `sizes` props to every `next/image`; lazy-load below-the-fold images and campus videos (`preload="metadata"` inside modal only).

---

## 13. Verification & Testing Plan

1. **Static & Build Checks**: `npx tsc --noEmit`, `npm run lint`, `npm run build` (must exit 0 with no new warnings). Also verify `backend` remains untouched via `git diff --stat`.
2. **Functional QA**: Verify all 19 routes render cleanly (200/expected redirect), `#section-*` footer anchors work, `EnrollmentModal`, `ContactForm`, `WriteReviewModal`, `VideoModal`, `AiAdvisor`, Gallery filter/load-more/lightbox, Teacher filter/modals, `/teacher-attendance` flows (with backend running or mocked offline check), `/admin/login` + all 7 `/admin` tabs & 6 attendance sub-tabs.
3. **Responsive Visual QA**: Capture/inspect screenshots at `375px` (mobile), `768px` (tablet), `1280px` & `1440px` (desktop) — check overflow, face cropping, sticky header clearance, footer, and modals.
4. **Accessibility Audit (WCAG 2.2 AA)**: Keyboard-only tab pass through header, drawer, hero controls, accordion, modals, forms; contrast verification; heading hierarchy; screen-reader labels.
5. **Lighthouse (Mobile & Desktop)**: Run against production build (`npm run build && npm run start`) targeting **90+** across Performance, Accessibility, Best Practices, and SEO on mobile. Report exact scores and any environment limitations (e.g., if backend/MongoDB isn't reachable during local tests).

---

## 14. Proposed Frontend File Deletions (Pending Approval)

> **No files have been deleted yet.** Deletions happen **only after** Step 4 approval and Git backup/branch creation (Step 5).

### Group A — 59 Unreachable / Dead Frontend Files (Zero Imports from Any `src/app/` Entry Point)
- **Legacy top-level components (18):** `src/components/AdmissionsCtaBanner.tsx`, `CampusFacilityShowcase.tsx`, `ContactPageContent.tsx`, `CourseCard.tsx`, `CoursesCatalog.tsx`, `CoursesPageContent.tsx`, `HeroSection.tsx`, `HomeAboutSection.tsx`, `HomeCoursesSection.tsx`, `HomeCtaSection.tsx`, `HomeTestimonialsSection.tsx`, `HomeWhyChooseSection.tsx`, `Instructors.tsx`, `ManagingDirectors.tsx`, `SectionHeader.tsx`, `StatsStrip.tsx`, `StrengthsSection.tsx`, `TrainerCard.tsx`
- **Unused 3D sub-components (3):** `src/components/3d/FloatingParticles.tsx`, `GeometricObjects.tsx`, `index.ts`
- **Unused animation helpers (3):** `src/components/animations/Card3DTilt.tsx`, `ParallaxSection.tsx`, `index.ts`
- **Unused contact components (5):** `src/components/contact/ContactCTA.tsx`, `ContactFAQ.tsx`, `ContactForm.tsx`, `ContactHero.tsx`, `ContactInfoCards.tsx`
- **Unused course components (4):** `src/components/courses/CourseCard.tsx`, `CourseCategories.tsx`, `CourseDetails.tsx`, `CourseGrid.tsx`
- **Unused gallery components (3):** `src/components/gallery/GalleryFilters.tsx`, `GalleryGrid.tsx`, `ImageLightbox.tsx`
- **Unused home component (1):** `src/components/home/HomeCTA.tsx`
- **Unused layout/provider (2):** `src/components/layout/PageContainer.tsx`, `src/components/providers/MotionProvider.tsx`
- **Unused teachers components (3):** `src/components/teachers/TeacherCard.tsx`, `TeacherGrid.tsx`, `TeachersVideoSection.tsx`
- **Unused testimonial component (1):** `src/components/testimonials/TestimonialCarousel.tsx`
- **Unused UI primitives (8):** `src/components/ui/AnimatedSection.tsx`, `Badge.tsx`, `Button.tsx`, `GeometricBackground.tsx`, `Input.tsx`, `SectionHeading.tsx`, `Select.tsx`, `Textarea.tsx`
- **Unused legacy data files (6):** `src/data/courses.ts`, `facilities.ts`, `gallery.ts`, `teachers.ts`, `testimonials.ts`, `trainers.ts`
- **Unused hooks (2):** `src/hooks/useInView.ts`, `useMediaQuery.ts`

### Group B — Require Explicit Confirmation Before Deleting
| File(s) | Status | Reason to Confirm |
|---|---|---|
| `src/lib/db.ts` | Unreachable (23 lines) | Contains only `Instructor` & `Director` TypeScript interfaces; only imported by dead `Instructors.tsx` & `ManagingDirectors.tsx`. Confirm deletion because of the filename `db.ts`. |
| `src/components/3d/Hero3DScene.tsx`, `SceneFallback.tsx`, `SceneLoader.tsx` (+ `three` / `@types/three` in `package.json`) | Currently active in `Hero.tsx` | 3D spinning book conflicts with "no needless animation / established international school" and adds heavy JS bundle cost impacting mobile Lighthouse 90+. |
| `src/components/courses/CoursesHeroVisuals.tsx` | Currently active in `/courses` | Decorative gradient SVG desk/books illustration; proposed replacement is real SPNW photography. |
| `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/components/animations/PageTransition.tsx` | Thin wrappers | Single-line re-exports / pass-through wrapper; optional cleanup after updating `src/app/layout.tsx` imports. |

### Explicitly Kept / Never Deleted
- `backend/**`, `src/app/api/**`, `src/services/**`, `src/types/**`, `src/context/AuthContext.tsx`, `src/lib/constants.ts`, `src/lib/validations.ts`, `src/lib/testimonials.ts`, `src/lib/ensureTeachersSheet.ts` (filesystem helper used by `/trainers`), `public/**`, `backup/**`, `.env*`, `AGENTS.md`, `next.config.ts`.

---

## 15. Implementation Sequence (Post-Approval)

1. Verify clean Git state, tag/backup `main` (e.g., `backup/pre-frontend-rebuild`), create branch `feat/frontend-rebuild`.
2. Delete only the user-approved frontend files from Group A / Group B.
3. Read relevant Next.js `16.4.6` docs in `node_modules/next/dist/docs/`.
4. Implement Design System (`globals.css`, `layout.tsx`, fonts, header, footer, shared primitives, modals, floating controls).
5. Build **Homepage (`/`)** and present for review before proceeding.
6. Build remaining pages one by one: `/about`, `/courses`, `/courses/english`, `/courses/computer`, `/courses/tuition`, `/teachers` (& `/trainers`), `/gallery`, `/testimonials`, `/contact`, `/privacy-policy`, `/terms`, `not-found.tsx`, `loading.tsx`.
7. Restyle `/teacher-attendance`, `/admin/login`, and `/admin` (all 7 tabs + 6 attendance sub-tabs) without changing API or auth logic.
8. Run full QA (`tsc`, `lint`, `build`, mobile/desktop screenshots, interactive tests, WCAG 2.2 AA check, Lighthouse mobile/desktop).
9. Report all changes and wait for user approval before any merge or deploy.

---

## 16. Open Questions & Missing Verified Information

1. **Institution type & exact classes**: Which exact school grades/boards does **Tuition Classes** cover (e.g., Grade 1–10, Matric, FSc, BISE Peshawar, MDCAT/ECAT)? `README.md` mentions BISE/MDCAT/ECAT while live `tuitionSectionData` omits grade levels.
2. **Primary audience & tone**: Confirm priority order among students, parents, teachers, and admins (and typical student age range).
3. **Main visitor action**: Currently `/admissions` redirects to `/courses` and online admissions API is `410` disabled; visitors submit a **Course Inquiry** or message WhatsApp. Confirm whether the primary header/hero CTA should be **Inquire Now**, **Book a Campus Visit**, or **Explore Courses**.
4. **Logo & colours**: Confirm keeping the authentic S.P.N.W crest with the refined **Deep Collegiate Navy `#0E233E` + Warm Chalk `#FBF9F5` + Heritage Brass `#855F16` / Crest Gold `#E0B85E`** palette (vs keeping bright `#F5B83D` yellow-gold).
5. **Reference websites**: Share 2–3 reference sites you admire (and what you like about each) if you want them factored in before building.
6. **Verified statistics / dates**: Do you have any additional verified numbers (e.g., alumni count, certificates issued, awards) or should we display only the data-derived facts (`May 2003`, `8` programme areas, actual course & faculty counts)? Also confirm updating `/privacy-policy` date (currently `2024–2025`) and dynamic copyright year in Footer (currently hardcoded `2026`).
7. **Campus exterior photo**: `about-building.webp` is authentic, though visually stark — do you have another campus exterior photo, or should we keep it framed modestly and lead the Hero with `hero1.webp` (graduation ceremony)?
8. **Global widgets & scrollbar**:
   - Keep both `AiAdvisor` (Study Assistant) and `FloatingWhatsapp` (toned down with zero pulsing rings), or consolidate/remove one?
   - Switch `<html lang="en" dir="rtl">` (current left-scrollbar hack) to standard `dir="ltr"`?
9. **Group B deletions**: Confirm whether to delete `src/lib/db.ts`, `Hero3DScene` (+ `three` package), `CoursesHeroVisuals.tsx`, and thin wrappers (`Navbar.tsx`, `Footer.tsx`, `PageTransition.tsx`).
10. **Footer Campus Address**: Currently shown only on `/about` and `/contact`. Keep that behavior, or show the Hayatabad address in the footer on every page (standard for schools)?
