# SPNW Educational Palace — REST API Reference

Base URL (local): `http://localhost:5000/api`

All responses follow a consistent JSON envelope:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Descriptive status message",
  "data": {},
  "meta": {}
}
```

Errors return:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Human-readable error message",
  "errors": [{ "field": "email", "message": "Please provide a valid email address" }]
}
```

---

## 1. Health Check

### `GET /api/health`
Public endpoint returning service, MongoDB Atlas, and Cloudinary configuration status.

---

## 2. Admin Authentication (`/api/auth`)

Authentication uses JWT delivered both as an HTTP-only cookie (`spnw_admin_token`) and in the `data.token` field (accepted via `Authorization: Bearer <token>`).

### `POST /api/auth/login`
- **Access:** Public (rate limited)
- **Body (JSON):**
  ```json
  { "email": "admin@spnwedupalace.edu.pk", "password": "your-password" }
  ```
- **Response (`200`):** `{ admin, token }`

### `POST /api/auth/logout`
- **Access:** Public
- Clears the HTTP-only authentication cookie.

### `GET /api/auth/me`
- **Access:** Protected (`admin`, `super_admin`)
- Returns the currently authenticated admin profile.

### `POST /api/auth/register`
- **Access:** Protected (`super_admin` only). Public registration is disabled; create the initial `super_admin` locally via `npm run bootstrap:admin` using `ADMIN_SEED_*` variables in `backend/.env`.
- **Body (JSON):**
  ```json
  { "name": "Admin Name", "email": "user@spnwedupalace.edu.pk", "password": "StrongPassword123", "role": "admin" }
  ```

### `PUT /api/auth/change-password`
- **Access:** Protected (`admin`, `super_admin`)
- **Body (JSON):** `{ "currentPassword": "...", "newPassword": "..." }`

---

## 3. Teachers (`/api/teachers`)

### `GET /api/teachers`
- **Access:** Public (authenticated admins may pass `?includeInactive=true`)
- **Query Params:** `facultyGroup` (`director` | `male` | `female`), `category` (`english` | `computer` | `special`), `search`

### `GET /api/teachers/:id`
- **Access:** Public

### `POST /api/teachers`
- **Access:** Protected (`admin`, `super_admin`)
- **Content-Type:** `multipart/form-data` (optional `image` file up to 5MB) or `application/json`
- **Fields:** `name` (required), `role` (required), `bio` (required), `facultyGroup`, `category`, `categoryLabel`, `designation`, `department`, `qualification`, `specialties`, `fullBiography`, `image`, `cropCoordinates`, `displayOrder`, `isActive`

### `PUT /api/teachers/:id`
- **Access:** Protected (`admin`, `super_admin`)
- **Content-Type:** `multipart/form-data` or `application/json`
- Replaces old Cloudinary/uploaded photo automatically when a new `image` file is provided.

### `DELETE /api/teachers/:id`
- **Access:** Protected (`admin`, `super_admin`)

---

## 4. Gallery (`/api/gallery`)

### `GET /api/gallery`
- **Access:** Public (admins may pass `?includeInactive=true`)
- **Query Params:** `category` (`events` | `students` | `teachers` | `campus` | `classrooms`), `featured` (`true`), `limit`

### `GET /api/gallery/:id`
- **Access:** Public

### `POST /api/gallery`
- **Access:** Protected (`admin`, `super_admin`)
- **Content-Type:** `multipart/form-data` (file field `image`) or `application/json` (`image` URL)
- **Fields:** `title`, `caption`, `category`, `categories`, `description`, `location`, `isFeatured`, `isActive`, `displayOrder`

### `PUT /api/gallery/:id`
- **Access:** Protected (`admin`, `super_admin`)

### `DELETE /api/gallery/:id`
- **Access:** Protected (`admin`, `super_admin`)

---

## 5. Testimonials (`/api/testimonials`)

### `GET /api/testimonials`
- **Access:** Public (authenticated admins may pass `?includeInactive=true` or `?status=pending|approved|rejected|all`)
- **Query Params:** `featured` (`true`), `status` (`pending` | `approved` | `rejected` | `all`, admin only)
- Public callers only receive `approved` and active testimonials.

### `POST /api/testimonials/submit`
- **Access:** Public (rate limited: 10 requests / 15 min, 16KB max payload)
- **Body (JSON):**
  ```json
  {
    "name": "Ayesha Khan",
    "course": "IELTS Preparation",
    "rating": 5,
    "quote": "The instructors are supportive and helped me build strong speaking confidence."
  }
  ```
- Always saves the review with `status: "pending"` and `isActive: false` until approved by an admin.

### `GET /api/testimonials/:id`
- **Access:** Public (returns approved testimonials only; admins can view any)

### `POST /api/testimonials`
- **Access:** Protected (`admin`, `super_admin`)
- **Content-Type:** `multipart/form-data` or `application/json`
- **Fields:** `name`, `role`, `quote`, `course`, `rating` (1–5), `session`, `image`, `status`, `isFeatured`, `isActive`

### `PATCH /api/testimonials/:id/status`
- **Access:** Protected (`admin`, `super_admin`)
- **Body (JSON):** `{ "status": "approved" | "rejected" | "pending" }`

### `PUT /api/testimonials/:id`
- **Access:** Protected (`admin`, `super_admin`)

### `DELETE /api/testimonials/:id`
- **Access:** Protected (`admin`, `super_admin`)

---

## 6. Enquiries (`/api/enquiries`)

### `POST /api/enquiries`
- **Access:** Public (rate limited: 30 requests / 15 min)
- **Body (JSON):**
  ```json
  {
    "name": "Tariq Khan",
    "email": "tariq@example.com",
    "phone": "03001234567",
    "subject": "Course Inquiry",
    "interest": "english",
    "course": "B1 Level English",
    "shift": "Evening Shift",
    "message": "I would like fee details for the evening batch.",
    "source": "contact"
  }
  ```
- **Response (`201`):** Returns `{ enquiry, directWhatsAppUrl }`.

### `GET /api/enquiries`
- **Access:** Protected (`admin`, `super_admin`)
- **Query Params:** `status` (`new` | `in_progress` | `resolved` | `archived`), `source`, `search`, `page`, `limit`

### `GET /api/enquiries/:id`
- **Access:** Protected (`admin`, `super_admin`)

### `PATCH /api/enquiries/:id` & `PUT /api/enquiries/:id`
- **Access:** Protected (`admin`, `super_admin`)
- **Body (JSON):** `{ "status": "in_progress", "adminNotes": "Called student on WhatsApp" }`

### `DELETE /api/enquiries/:id`
- **Access:** Protected (`admin`, `super_admin`)

---

## 7. Admin Dashboard (`/api/dashboard`)

### `GET /api/dashboard` & `GET /api/dashboard/overview`
- **Access:** Protected (`admin`, `super_admin`)
- Returns aggregated counts for Teachers (by group), Gallery (by category), Testimonials, Enquiries (by status), recent enquiries, recent teachers, and MongoDB/Cloudinary health indicators.
