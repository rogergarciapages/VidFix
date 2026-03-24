# 🎬 AI Video Generator SaaS (Next.js 16)

## 1. Overview

A minimal, high-performance SaaS application that enables companies to generate simple marketing videos using:

- Uploaded images (2–5 per project)
- Short marketing text (≤ 80 characters per image)
- Predefined visual styles
- Music selection or upload
- Output format selection (TikTok, YouTube, etc.)

The system produces a downloadable **MP4 video** via an automated pipeline.

---

## 2. Tech Stack

### Frontend
- Next.js 16 (App Router)
- React Server Components
- TailwindCSS
- Typography-first design (Helvetica / Inter)

### Backend
- Next.js Route Handlers (API layer)
- Prisma ORM + PostgreSQL
- FFmpeg (video rendering)

### Infrastructure
- Storage: S3-compatible (MinIO recommended)
- Queue: BullMQ + Redis (or lightweight job runner for MVP)
- Auth: Magic link (email-based)

---

## 3. SaaS Pricing Model

### Plans

| Plan        | Price | Video Limit / Month |
|-------------|------|----------------------|
| Junior      | $10  | 3 videos             |
| Enterprise  | $30  | 10 videos            |
| Agency      | $120 | 50 videos            |

---

## 4. Subscription Logic

### Rules
- Users can only generate videos within their monthly quota
- Monthly reset based on billing cycle
- Prevent video generation if quota exceeded
- Upgrade/downgrade supported

---

## 5. Core Features

### Authentication
- Email + magic link
- Session via cookies

### Dashboard
- Project list
- Status tracking
- Video download
- Remaining quota

### Project Wizard
1. Company info
2. Upload images + text
3. Style selection
4. Extras (CTA, music)
5. Output format
6. Generate

---

## 6. Video Pipeline

- Normalize images
- Create slide clips
- Overlay text
- Concatenate clips
- Add music
- Export MP4

---

## 7. Storage

/projects/{projectId}/images/
/projects/{projectId}/output.mp4

---

## 8. Billing

- Stripe subscriptions
- Webhooks for updates
- Quota enforcement

---

## 9. Folder Structure

/app
/components
/lib
/workers
/prisma

---

## 10. Core Insight

Structured input → deterministic rendering → media output
