# SPNW Educational Palace — Official Web Portal

> **"Learn • Grow • Succeed"**  
> Premier educational academy located in Sector F-1, Hayatabad, Peshawar, Pakistan.

---

## 🏛️ About SPNW Educational Palace

SPNW Educational Palace is a distinguished academic institution dedicated to:
* **English Language Institute:** Comprehensive 7-stage pathway (Beginner, A1, A2, B1, B2, Perspective One & Two, Grammar, Pronunciation, Conversation).
* **Computer Institute & IT Skills:** Hands-on training in MS Office, CIT, DIT, web development, and practical programming.
* **Academic Coaching & Entry Tests:** Rigorous coaching for BISE Peshawar board examinations and MDCAT/ECAT entrance tests.
* **Handwriting & Calligraphy Studio:** English cursive and Urdu calligraphy development.

---

## 🎨 Brand Identity & Visual Language

* **Primary Deep Navy:** `#061D35`
* **Dark Navy / Border Blue:** `#082746`
* **Royal Gold Accent:** `#F5B83D`
* **Warm Gold Gradient:** `#FFC957` / `#D49B28`
* **Soft Light Background:** `#F5F8FC`
* **Typography:** Plus Jakarta Sans (`var(--font-jakarta)`) for headings; Inter (`var(--font-inter)`) for body copy.

---

## 📂 Architecture & Directory Layout

```text
spnw-educational-palace/
│
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── teachers/
│   │   ├── students/
│   │   ├── classrooms/
│   │   ├── courses/
│   │   └── gallery/
│   ├── icons/
│   └── fonts/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root HTML & body shell with Navbar/Footer
│   │   ├── page.tsx                # Modular Homepage
│   │   ├── globals.css             # Tailwind v4 styles and CSS variables
│   │   ├── not-found.tsx           # 404 error page
│   │   ├── loading.tsx             # Route-level branded loading spinner
│   │   │
│   │   ├── about/page.tsx          # Academy mission, vision, values & story
│   │   ├── courses/page.tsx        # Institute course catalog
│   │   ├── courses/[slug]/page.tsx # Dynamic individual course detail pages
│   │   ├── teachers/page.tsx       # Faculty directory & director profiles
│   │   ├── admissions/page.tsx     # Online application, steps & requirements
│   │   ├── contact/page.tsx        # Interactive contact form & Google Map
│   │   ├── gallery/page.tsx        # Campus life photo gallery & lightbox
│   │   ├── testimonials/page.tsx   # Verified student success stories & reviews
│   │   ├── privacy-policy/page.tsx # Data protection & privacy policy
│   │   ├── terms/page.tsx          # Admission rules & campus conduct
│   │   │
│   │   └── api/
│   │       ├── contact/route.ts    # Contact inquiries & WhatsApp link generator
│   │       └── admissions/route.ts # Admission applications endpoint
│   │
│   ├── components/
│   │   ├── layout/                 # Navbar, Footer, MobileMenu, PageContainer
│   │   ├── home/                   # Hero, Statistics, CoursesPreview, WhyChooseUs, etc.
│   │   ├── about/                  # AboutHero, OurMission, OurVision, OurValues, OurStory
│   │   ├── courses/                # CourseCard, CourseGrid, CourseDetails, CourseCategories
│   │   ├── teachers/               # TeacherCard, TeacherGrid, TeacherProfileModal
│   │   ├── admissions/             # AdmissionForm, AdmissionSteps, AdmissionRequirements
│   │   ├── contact/                # ContactHero, ContactInfoCards, ContactForm, LocationSection
│   │   ├── gallery/                # GalleryGrid, GalleryFilters, ImageLightbox
│   │   ├── testimonials/           # TestimonialCard, TestimonialCarousel
│   │   ├── ui/                     # Button, Badge, Modal, Input, Select, Textarea, etc.
│   │   └── providers/              # MotionProvider (Framer Motion)
│   │
│   ├── data/
│   │   ├── courses.ts              # Course curriculum and descriptions
│   │   ├── teachers.ts             # Faculty profiles and designations
│   │   ├── testimonials.ts         # Verified student quotes and reviews
│   │   ├── gallery.ts              # Campus imagery records and categories
│   │   ├── navigation.ts           # Header, footer, and quick links
│   │   └── faqs.ts                 # Academy frequently asked questions
│   │
│   ├── lib/
│   │   ├── utils.ts                # cn, formatters, and slug helpers
│   │   ├── validations.ts          # Contact & admission form validators
│   │   └── constants.ts            # Brand colors, contact details, social links
│   │
│   ├── hooks/
│   │   ├── useInView.ts            # Intersection observer viewport hook
│   │   ├── useScrollPosition.ts    # Scroll coordinate & threshold hook
│   │   └── useMediaQuery.ts        # Responsive media query observer
│   │
│   ├── types/
│   │   ├── course.ts
│   │   ├── teacher.ts
│   │   ├── testimonial.ts
│   │   ├── contact.ts
│   │   └── index.ts                # Centralized domain types
│   │
│   └── styles/
│       └── animations.css          # Supplementary keyframe animations
│
├── .env.example
├── components.json
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Type-Checking & Verification
```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## 🔮 Future Roadmap (Architecture Ready)

The restructured foundation supports seamless plug-and-play development for future modules:
1. **Admin Dashboard:** Role-based management for inquiries and student records.
2. **Student Portal:** Attendance tracking, mock test results, and lecture materials.
3. **Teacher Portal:** Batch attendance logging and test grading.
4. **Online Fee Management:** Automated fee vouchers and receipt verification.
5. **Computerized Examination:** Online MCQs and diagnostic skill tests.
6. **AI English Practice Assistant:** Conversational speaking and pronunciation partner.

## Full-Stack Workspace

The existing Next.js application is kept at the repository root as the frontend; it has not been moved into a `frontend/` directory. The independent Express and MongoDB API lives in `backend/`. This keeps the current application and its configurations intact while maintaining a clear frontend/backend boundary.

### Start the Backend

Configure local values in `backend/.env` using `backend/.env.example` as a reference, then run:

```bash
cd backend
npm install
npm run dev
```

The API listens on port `5000` by default. Configure `MONGODB_URI`, `JWT_SECRET`, and any optional integration credentials locally; never commit populated environment files. The backend's `.gitignore` and the root `.gitignore` exclude them.

See [`documentation/PROJECT_STRUCTURE.md`](documentation/PROJECT_STRUCTURE.md) for the folder guide, [`documentation/API.md`](documentation/API.md) for the API route groups, and [`documentation/DATABASE.md`](documentation/DATABASE.md) for MongoDB configuration.
