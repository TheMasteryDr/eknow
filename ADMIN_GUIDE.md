# EKnowFX Admin Dashboard — Staff Usage Guide

## Accessing the Staff Portal

1. Navigate to `/admin/login` (or click **Staff Portal** in the website footer).
2. Sign in with the authorised staff credentials configured in your environment (`ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD` on initial setup).
3. All `/admin/*` pages and `/api/admin/*` endpoints verify a signed `HttpOnly` JWT session cookie server-side. Unauthenticated visitors are redirected to `/admin/login`.

---

## Managing Enrollment Applications (`/admin/enrollments`)

- Filter applications by lifecycle status: `NEW`, `CONTACTED`, `QUALIFIED`, `ENROLLED`, `ARCHIVED`.
- Change any applicant's status inline using the dropdown; updates persist immediately to PostgreSQL.
- Add internal admissions follow-up notes and click **Save Note**.
- Click **Export CSV** to download all filtered enrollment leads safely sanitized against CSV formula injection.

---

## Draft vs. Published Content Governance

Every major content module supports explicit **`DRAFT`** and **`PUBLISHED`** states. Only `PUBLISHED` records render on the public website.

### 1. Training Programmes (`/admin/content/programmes`)
- Edit programme descriptions, learning outcomes, training format, duration, and tuition display.
- Leave **Tuition Price Display** or **Duration** blank until management confirms final pricing; blank values display *"Contact Admissions"* / *"Confirmed on inquiry"* cleanly.
- Set **Enrollment Availability** (`OPEN`, `WAITLIST`, `CLOSED`, `BY_APPLICATION`).

### 2. Market Analysis Outlooks (`/admin/content/market-analysis`)
- Publish new outlooks for `XAUUSD`, `EURUSD`, `GBPUSD`, `USDJPY`, or any custom pair.
- Uncheck **Mark as Illustrative Sample Content** when publishing live analyst outlooks.
- Upload or paste a verified chart image URL, or choose one of the built-in structural diagram presets.

### 3. Blog & Educational Resources (`/admin/content/blog`)
- Write original educational articles using clean Markdown (`##` headings, bullet lists, numbered steps).
- Save as `DRAFT` for editorial review, then switch to `PUBLISHED` when approved.

### 4. Team & Mentors (`/admin/content/team`)
- Replace monogram placeholders by pasting verified studio portrait URLs into **Portrait Image URL**.
- Update biographies, areas of expertise, and verified social media links, then set **Verification Status** to `VERIFIED`.

### 5. Testimonials (`/admin/content/testimonials`)
- By design, the public homepage **automatically hides** the Student Experiences section whenever zero `PUBLISHED` testimonials exist.
- Only publish testimonials that have student consent and a verified source.

### 6. Branch Locations (`/admin/content/branches`)
- Historical Ibadan and Benin City addresses are pre-loaded as `DRAFT` with `PENDING_CONFIRMATION`.
- Once management confirms active leases and operating hours, update the details and click **Publish** to display them on `/about` and `/contact`.

### 7. Site Settings, WhatsApp & SEO (`/admin/settings`)
- Update the primary phone number, WhatsApp number (digits only, e.g., `2348120476517`), default WhatsApp greeting, admissions email, and social URLs.
- Toggle the top **Announcement Bar** for cohort launches.
- Enable **Display Verified Numerical Statistics** only once management confirms exact student/community figures.
- Update default SEO title, meta description, and the global Trading Risk Disclaimer.
