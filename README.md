# ScopeGuard AI

An AI-powered scope-creep detector and change-order assistant for freelancers and small digital agencies.

## Target User
Freelance developers, designers, and small agencies (1–10 employees) who lose billable revenue to informal out-of-scope client requests.

## Planned Core Features
- Project & SOW Vault: for client contracts, deliverables, exclusions, and hourly rates
- Request Analyzer: to compare incoming client messages against the stored SOW
- Change-Order Log: tracking in-scope vs. out-of-scope requests and protected revenue
- Auth & Dashboard: for private agency workspaces

## Tech Stack
- Frontend: Next.js (App Router), Tailwind CSS
- Backend: Python FastAPI
- Database & Auth: Supabase (PostgreSQL)
- AI: Google Gemini API
- Deployment: Vercel + Render

## Local Frontend Setup (Week 2)
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:3000` in your browser to inspect the skeleton routes (`/`, `/dashboard`, `/analyzer`, `/about`, `/login`).

## Current Status
- **Week 1:** PoC Project Brief approved; repository initialized.
- **Week 2 (Frontend Foundations):** Drafted 5 lo-fi Figma wireframes (`Home`, `Dashboard`, `SOW Detail & Requests`, `Login / Signup`, `AI Scope-Creep Analyzer`) and added the Next.js + Tailwind skeleton in `frontend/` with reusable `Navbar`, `Hero`, `Card`, and `Footer` components and responsive route shells.