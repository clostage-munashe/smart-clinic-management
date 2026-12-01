# Smart Clinic

Responsive clinic-management demonstration built with React, TypeScript and Vite, with a small Node API for the optional Gemini assistant.

## Project layout

```text
backend/       Node API and server-only environment settings
frontend/      React application, routes, styles and public assets
package.json   Root development scripts and shared dependencies
```

## Run locally

1. Use Node.js 22.6 or later and install root dependencies with `npm install`.
2. Copy `backend/.env.example` to `backend/.env`, set the Gemini key, approved staff email allowlist, and Resend email settings.
3. Run `npm run dev` to start both the frontend and backend together.
4. Copy `frontend/.env.example` to `frontend/.env.local` if the API URL differs from `http://localhost:8787`.

Registration, login, clinician availability and appointments use the Node backend. Passwords are scrypt-hashed in a local SQLite database, bearer sessions expire after 24 hours. Doctor and nurse accounts can currently self-register without an invite code. They must publish their weekly availability from their staff workspace before patients can see bookable slots. Staff identities and credentials are not verified by this application; do not use this open registration flow for real clinical records until clinic approval is added.

The local assistant uses a Gemini API key configured as `GEMINI_API_KEY` in `backend/.env`. Never put this key in a `VITE_` variable or frontend code. Create/manage the key in Google AI Studio. The backend restricts the assistant to general platform and clinic-operations help, not diagnosis or treatment advice. `GEMINI_MODEL` defaults to `gemini-3.8-flash`; if Google reports that model as temporarily unavailable, the API tries `GEMINI_FALLBACK_MODEL` (default `gemini-3.5-flash-lite`).

For contact form email delivery, set `CONTACT_RECIPIENT_EMAIL`, `CONTACT_FROM_EMAIL` (a sender verified with your email provider), and `RESEND_API_KEY` in `backend/.env`. The server saves submissions to SQLite and sends them through the Resend Email API. If delivery isn't configured or accepted, the form reports that clearly instead of claiming the email was sent. Provider acceptance confirms the send request was accepted, but does not prove the recipient's inbox received it.

## Deploy chat on Vercel

The Vercel deployment serves the frontend and the `api/assistant.js` serverless endpoint. Registration, login, provider schedules and appointments are served by the separate Node backend. In the Vercel project, add `GEMINI_API_KEY` as a server-side Environment Variable for Production (and Preview if needed), then redeploy. Optionally set `GEMINI_MODEL` and `GEMINI_FALLBACK_MODEL`; they default to `gemini-3.8-flash` and `gemini-3.5-flash-lite`. The endpoint tries the fallback when Google returns a temporary `UNAVAILABLE` response. Never use a `VITE_` prefix for the key. The local Node API uses `backend/.env`, while the Vercel function reads Vercel project environment variables.

For live registration, login, clinician search, schedules and appointments, deploy the Node backend to a persistent Node host and set Vercel's `VITE_API_URL` to that backend origin (no `/api/...` suffix). Set the backend's `FRONTEND_ORIGIN` to the deployed site origin. The SQLite database is local to the backend host, so use persistent storage or a managed database before relying on live accounts.

The Vercel assistant endpoint returns a visible setup or provider error when a key is missing, invalid, over quota, or cannot access the selected model.

## Demo limitations

- FAQ questions and demo settings are stored in this browser. Authentication works against the local API, but the local SQLite database and session setup are a demonstration and still need production hardening and backups.
- Clinic records, provider credentials, fees, pharmacy stock and medication prices are not connected to verified clinic data. Do not enter real patient or health information.
- Geolocation is requested only after the user chooses “Share my location”. Find-a-clinic opens live device location and supports map search. Facility search links to the Ministry of Health Impilo national facility register; the app does not claim listings are currently open.
- Marketplace examples do not claim live medicine availability or real prices. Confirm any medicine with a licensed pharmacy.
- Supabase authentication, database, role-based RLS, live clinic feeds, verified maps, appointment persistence, clinician chat, AI reminder lifecycle, and real marketplace integrations still need implementation before real-world clinic use.

## Useful commands

- `npm run dev` — frontend and backend development servers
- `npm run dev:frontend` — frontend only
- `npm run backend` — local Node API
- `npm run build` — TypeScript and production frontend build
- `npm run lint` — frontend lint

