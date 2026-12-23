# StartupCredits.tech (`react-example`)

Real-time startup credits, grants & perks directory, 7-step eligibility engine, live AI & social radar, and AI agent auto-apply generator (`apply.md` + `programs.json`).

---

## Implemented Features

- **Credits Directory:** Pre-populated dataset of 35+ verified active startup credit & grant programs with instant search, category/source filters, "No investor needed only" toggle, detail side-over drawers, and a collapsible 23 closed/paused programs watchlist.
- **7-Step Eligibility Wizard:** Interactive questionnaire filtering qualified grants in real time by region, incorporation status, funding raised, VC affiliation, company age, team size, and tech stack.
- **Live AI & Social Radar:** Multi-directory aggregator via Gemini search grounding (`/api/search-credits`) and tweet/announcement parser (`/api/extract-tweet`) to discover and merge new grant drops.
- **Agent Auto-Apply Packet:** Single-shot founder profile intake, downloadable `apply.md` playbook, `programs.json` queue export, and 1-click master agent prompt generation.
- **Client Persistence:** `localStorage` synchronization for custom program merges, application queues, and founder profile settings.

---

## Tech Stack

- **Frontend:** React (`^19.0.1`), Vite (`^8.3.0`, `@vitejs/plugin-react: ^6.1.1`), Tailwind CSS (`^4.3.3`, `@tailwindcss/vite: ^4.3.3`, `autoprefixer: ^10.4.21`), Lucide React (`^0.546.0`), Motion (`^12.23.24`), TypeScript (`^7.0.2`).
- **Backend & Runtime:** Express (`^4.21.2`), Dotenv (`^17.2.3`), `tsx` (`^4.21.0`), `esbuild` (`^0.25.0`), `@types/*`.
- **AI SDK:** `@google/genai` (`^2.4.0`).

---

## Architecture & Folder Structure

- **Frontend SPA:** `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/data/programs.ts`.
- **Backend Entrypoint:** `server.ts` (Express server mounting Vite middleware in dev mode).
- **API Routes:** 
  - `POST /api/search-credits`
  - `POST /api/extract-tweet`
- **Config & Entry Files:** `index.html`, `metadata.json`, `vite.config.ts`, `tsconfig.json`, `.env.example`.

---

## AI & Gateway Setup

- `@google/genai` (`v2.4.0`) initialized server-side in `server.ts`.
- Model: `gemini-4-hydrogen` with Google Search grounding (`googleSearch: {}`) and structured JSON output (`responseMimeType: "application/json"`), plus built-in deterministic fallback data.

---

## Configuration & Required Runtime Environment Variables

- `GEMINI_API_KEY`
- `APP_URL`
- `PORT`

---

## Available Scripts (`package.json`)

- `npm run dev` (`tsx server.ts`)
- `npm run build` (`vite build`)
- `npm run preview` (`vite preview`)
- `npm start` (`node server.js`)
- `npm run clean` (`rm -rf dist server.js`)
- `npm run lint` (`tsc --noEmit`)
