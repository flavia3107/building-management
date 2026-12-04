# building-management

A full-stack **Tenant & Building Management System** built end-to-end with **TypeScript** to practice backend architecture, relational database modeling, authentication/authorization, file storage, automated testing, and cloud deployment.

---

## Tech Stack

* **Frontend:** Angular (TypeScript, Standalone Components, Reactive Forms, Route Guards, HTTP Interceptors)
* **Backend:** Node.js + NestJS (or Express/Fastify) in TypeScript
* **Database & ORM:** PostgreSQL + Prisma (or Drizzle ORM)
* **Authentication & Security:** JWT Access Tokens + `HttpOnly` Refresh Cookies, `argon2`/`bcrypt`, RBAC Guards, CORS, Helmet, Rate Limiting
* **Storage & Notifications:** AWS S3 / Cloudflare R2 / Cloudinary (lease PDFs & maintenance photos), Resend / Nodemailer
* **Testing & Deployment:** Vitest / Jest + Supertest (integration tests), Docker Compose (local Postgres), Vercel/Netlify (Frontend), Render/Railway (Backend + Postgres)

---

## Architecture & Folder Structure

```text
building-management/
├── client/                  # Angular application
│   ├── src/app/
│   │   ├── core/            # Auth service, token refresh interceptor, role guards
│   │   ├── features/
│   │   │   ├── auth/        # Login & registration views
│   │   │   ├── manager/     # Occupancy overview, units, lease assignment, ticket triage
│   │   │   └── tenant/      # Active lease details, maintenance ticket submission & tracking
│   │   └── shared/          # Reusable UI components & API models
├── server/                  # TypeScript backend API
│   ├── prisma/              # Schema, migrations, and seed scripts
│   ├── src/
│   │   ├── auth/            # Login, refresh token rotation, password hashing
│   │   ├── users/           # User profiles & roles
│   │   ├── units/           # Apartment/unit inventory & occupancy status
│   │   ├── leases/          # Lease agreements & transactional unit status updates
│   │   ├── tickets/         # Maintenance requests, status workflow & ownership checks
│   │   └── storage/         # Pre-signed URLs / multipart upload handlers
├── docker-compose.yml       # Local PostgreSQL + Mailpit/MinIO (optional)
└── README.md