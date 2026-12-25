# Abdalle Hussein — Personal Portfolio & CMS

[![Live Site](https://img.shields.io/badge/Live%20Site-abdalle--portfolio.netlify.app-2563EB?style=for-the-badge)](https://abdalle-portfolio.netlify.app)
[![GitHub](https://img.shields.io/badge/GitHub-Abdalle13-0F172A?style=for-the-badge)](https://github.com/Abdalle13)

A modern, full-stack portfolio platform and Content Management System (CMS) built to showcase software engineering projects, technical skills, education milestones, and services — paired with a protected Admin Console for real-time content and credential management.

---

## Key Architecture & Capabilities

- **Responsive Public Portfolio:** Clean single-page showcase with dark/light theme support, smooth section navigation, interactive project detail views, and a contact inquiry form.
- **Full Administrative CMS (`/admin`):** Manage **Projects** (with ordering, featured/published flags, and ImageKit uploads), **Skills**, **Education**, **Services**, **Messages**, and **Profile/SEO Settings** in real time.
- **Dynamic Hero & About Image CMS:** Update hero and about photos directly from Admin Settings with automatic reflection on the live site.
- **Account Security Tab:** Update Admin login email and password securely in-app (`PUT /api/auth/credentials`).
- **RESTful Backend:** Express + TypeScript API with Zod/express-validator validation, rate limiting, Helmet, CORS allowlist, and JWT + HttpOnly cookie auth.
- **Cloud Media & Email:** ImageKit CDN for responsive image delivery (`srcSet`) and Nodemailer SMTP for contact notifications.

---

## Tech Stack

### Frontend (`frontend/`)
- **Framework:** React 18+ with TypeScript & Vite
- **Styling & UI:** Tailwind CSS, Lucide React, Framer Motion
- **Data & Routing:** TanStack Query, Axios, React Router DOM

### Backend (`backend/`)
- **Runtime & API:** Node.js, Express.js with TypeScript
- **Database:** MongoDB Atlas with Mongoose ODM
- **Security:** JWT + HttpOnly cookies, bcrypt, Helmet, Express Rate Limit, CORS
- **Media & Mail:** ImageKit SDK, Nodemailer
- **Hosting:** Netlify (Frontend) & Vercel (Backend API)

---

## Repository Structure

```text
portfolio/
├── frontend/                     # React + TypeScript + Vite SPA
│   └── src/
│       ├── components/           # Home, About, Skills, Projects, Education, Services, Contact
│       ├── pages/                # Public routes + Admin CMS pages
│       ├── layouts/              # Public & Admin layouts
│       ├── services/             # Typed Axios API client
│       ├── context/              # AuthContext & ThemeContext
│       └── utils/                # Responsive ImageKit helpers
├── backend/                      # Express + TypeScript REST API
│   └── src/
│       ├── config/               # MongoDB, ImageKit, Mailer, environment config
│       ├── controllers/          # Auth, Profile, Projects, Skills, Education, Services, Messages
│       ├── middleware/           # Auth guard, error handler, validation, rate limiter
│       ├── models/               # Mongoose schemas
│       └── routes/               # Public & Admin API routes
├── PROJECT_STATUS.md             # Development log
└── README.md
```

---

## Getting Started Locally

### Prerequisites
- Node.js v20+
- npm v10+
- MongoDB Atlas URI or local MongoDB instance

### 1. Backend Setup
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Key environment variables in `backend/.env`:
- `DATABASE_URL` — MongoDB connection string
- `JWT_SECRET` & `COOKIE_SECRET` — Token signing secrets
- `IMAGEKIT_PUBLIC_KEY`, `IMAGEKIT_PRIVATE_KEY`, `IMAGEKIT_URL_ENDPOINT` — ImageKit credentials
- `SMTP_*` — Email notification settings

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 3. Production Build
```bash
# Backend
cd backend && npm run build

# Frontend
cd frontend && npm run build
```

---

## Author

- **Abdalle Hussein** — Full-Stack Developer
- Live Portfolio: [https://abdalle-portfolio.netlify.app](https://abdalle-portfolio.netlify.app)
- GitHub: [@Abdalle13](https://github.com/Abdalle13)
