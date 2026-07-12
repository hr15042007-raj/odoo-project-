Research-based optimal FREE technology stack for TransitOps (Odoo Hackathon project). Must satisfy:
- Fully responsive (mobile + desktop).
- Strong backend, beautiful modern frontend, relational database.
- Zero cost: 100% open-source, self-hostable, no paid services.
- Supports all master requirements + additional features (real-time, analytics, ML mocks, maps, auth, exports).
- Most advanced, unique, and performant possible for hackathon.

RECOMMENDED STACK (Modern, AI-friendly, Hackathon-winning):

FRONTEND:
- Next.js 15 (App Router) + React 19 + TypeScript: SSR/SSG for performance, excellent SEO/responsiveness.
- Tailwind CSS + shadcn/ui + Radix UI: Beautiful, accessible, customizable components. Dark mode built-in.
- Recharts or Chart.js for analytics.
- Leaflet.js for maps/GPS.
- Zustand or Redux for state; TanStack Query for data fetching.

BACKEND:
- Next.js API Routes or separate FastAPI (Python) for maximum strength.
- OR: Full Odoo Community Edition (Python + PostgreSQL) with custom modules – perfect for hackathon theme. Extend with Python controllers.
- Alternative for pure custom: NestJS (TypeScript) or FastAPI.

DATABASE:
- PostgreSQL: Relational, strong constraints, excellent for entities like Vehicles/Drivers/Trips. Free, powerful.

AUTH & SECURITY:
- NextAuth.js or Clerk (self-hosted) / Supabase Auth (free tier) or Odoo's built-in.
- RBAC with role checks.

OTHER:
- Docker + Docker Compose: One-command local setup and deployment.
- Prisma or SQLAlchemy ORM.
- Vercel (free hobby) or Railway/Render (free tiers) for deployment, or self-host on VPS.
- GitHub for version control.
- For Odoo integration: Develop as Odoo module using Python/XML/JS.

Why this stack?
- Completely free/open-source.
- Highly responsive (Next.js mobile-first).
- Beautiful UIs out-of-the-box.
- Strong backend with async support, easy validations, background jobs.
- Supports real-time (via WebSockets or Server-Sent Events), charts, maps, exports (csv, pdf via libraries like pdf-lib).
- Advanced & unique: TypeScript for safety, AI integration possible (mock OpenAI or local models), scalable.
- Hackathon-friendly: Rapid development, huge ecosystem.

Setup: Provide full docker-compose.yml, package.json, requirements.txt, deployment guide. Ensure zero-cost deployment path (e.g., GitHub Pages + backend on Render free).