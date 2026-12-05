# KrishiFusion AI — Intelligent Integrated Farming Planner

**Tagline:** One Field. Multiple Harvests. More Income.

KrishiFusion AI is a mobile-first, lightweight, deployment-ready agricultural decision-support web application built for small and medium-scale farmers in **Bihar, India**. It combines curated Bihar agricultural practices, live Open-Meteo weather forecasts, and structured **Google Gemini AI** reasoning to recommend practical integrated farming, intercropping, aquaculture, beekeeping, and agroforestry combinations.

---

## 1. Problem Statement

Most small and medium farmers in Bihar cultivate fragmented plots and rely on a single seasonal crop. Relying on one crop exposes families to monsoon irregularity, flooding, soil depletion, and market price swings, while leaving inter-row space, field bunds, and seasonal ponds underutilized. At the same time, farmers have limited access to practical, affordable guidance on which proven global and Indian integrated farming practices (such as Rice + Fish, Rice + Duck, Maize + Cowpea, or Mustard + Beekeeping) actually match their own soil, drainage, water availability, and budget.

## 2. Proposed Solution

**KrishiFusion AI** helps farmers evaluate what works on *their specific land*—without accounts, login friction, or complex jargon:

1. Farmers enter their Bihar district, land size (in **acres, hectares, or local bigha** with custom bigha-to-acre conversion), soil/drainage (including **"I don't know"** options), water availability, season (Kharif/Rabi/Zaid), budget in ₹ INR, and goals.
2. The backend enriches the input with live **Open-Meteo** 7-day weather forecasts and relevant entries from a curated **ICAR / BAU / KVK / FAO** agricultural knowledge dataset.
3. **Google Gemini API** (`@google/genai`) evaluates crop compatibility, water constraints, flood/drainage risks, and budget limits using structured JSON output, explaining both *why recommended plans fit* and *why unsuitable alternatives were rejected*.
4. Farmers get a dynamic top-view **conceptual SVG field layout**, chronological implementation roadmap, risk mitigation cards, an interactive **Traditional vs. Integrated Profit Calculator**, and a contextual **Ask Krishi AI** assistant with optional browser voice readout.
5. For weak or offline rural connectivity, the app works as a **Progressive Web App (PWA)** with LocalStorage saved plans, offline Profit Calculator, and offline Agricultural Techniques Library.

---

## 3. Core Features

- **Responsive Home & Educational Showcase:** Lightweight landing page with Rice-Fish SVG illustration, 3-step workflow, and 8 popular farming combination cards.
- **5-Step AI Farm Planner:** District search across all 38 Bihar districts, optional GPS weather lookup, acres/hectares/bigha unit normalization, `"I don't know"` support, and meaningful loading states.
- **Real Google Gemini AI Integration (`POST /api/recommend`):** Uses `@google/genai` with structured JSON schema validation, system safety instructions, timeouts, retries, rate limiting, and an explicit non-AI rule-based fallback if Gemini is unreachable.
- **Personalized Results & Smart Field Visualization:** Ranked 1–3 recommendations, side-by-side comparison table, dynamic top-view SVG field diagram, implementation timeline, and risk mitigation cards.
- **Ask Krishi AI Chatbot (`POST /api/chat`):** Contextual Q&A grounded in the farmer's current profile and generated plan, with quick-tap questions and optional Web Speech API readout.
- **Curated Agricultural Knowledge Library:** Filterable library covering Intercropping, Mixed cropping, Integrated farming, Agroforestry, Crop rotation, Sequential cropping, Aquaculture integration, and Beekeeping integration.
- **Interactive Profit Calculator:** Deterministic JavaScript financial calculator comparing Traditional Single-Crop vs. Integrated Farming (Net Profit, ROI %, Additional Income, Break-even Price) with a Recharts comparison bar chart.
- **Offline PWA & LocalStorage:** Service worker shell caching, online/offline indicator, and offline access to Saved Plans, Techniques Library, and Profit Calculator.

---

## 4. Technology Stack

- **Frontend:** React 19, Vite 6, Tailwind CSS v4, React Router, Lucide React, Recharts
- **Backend:** Node.js, Express.js, Helmet, CORS, `express-rate-limit`
- **AI SDK:** `@google/genai` (configurable Gemini Flash model, default `gemini-3.6-flash`)
- **Weather API:** Open-Meteo Forecast API (no API key required)
- **Offline & Storage:** Service Worker (`public/sw.js`), Web App Manifest, Browser `localStorage`
- **Deployment:** Vercel-compatible static frontend (`dist/`) + serverless Express wrapper (`api/index.js`)

---

## 5. AI Architecture & Knowledge Grounding

- **Knowledge Grounding (`shared/agriculturalKnowledge.js`):** Stores curated practices referencing ICAR institutes (CIFA, IIMR, IIPR, IISR, CISH, IIVR, RCER Makhana), Bihar Agricultural University (BAU Sabour), National Bee Board, and FAO GIAHS. Relevant entries are scored and injected into the Gemini prompt as evidence.
- **Strict Structured Output (`server/geminiService.js`):** Uses `responseMimeType: "application/json"` and `responseSchema` so every recommendation includes suitability level (`High`/`Moderate`/`Low`), required conditions, land allocation percentages, INR estimates (allowing `null` when uncertain), timeline, risks, unsuitable conditions, and rejected alternatives.
- **Safety & Honesty Guardrails (`server/validation.js`, `server/fallbackEngine.js`):**
  - Sanitizes all inputs and AI outputs (strips HTML/script tags).
  - Never fabricates market prices or guarantees yields.
  - Never pretends a failed API call succeeded: if `GEMINI_API_KEY` is missing or the API fails, the backend returns an explicitly labeled `offline_fallback` rule-based plan (`isAiGenerated: false`).

---

## 6. Local Installation & Setup

### Prerequisites
- Node.js v20+ and npm
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/)

### Steps

1. **Clone the repository and install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your server-side Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key
   GEMINI_MODEL=gemini-3.6-flash
   PORT=3001
   ALLOWED_ORIGIN=http://localhost:5173
   ```
   > **Security note:** Never expose `GEMINI_API_KEY` in `VITE_*` variables or frontend code.

3. **Run the development servers (Frontend + Express API):**
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:3001/api/health`

4. **Run scenario tests & production build:**
   ```bash
   npm run test:scenarios
   npm run build
   ```

---

## 7. Deploying to Vercel

This repository includes `vercel.json` and `api/index.js` for zero-config Vercel deployment:

1. Push the repository to GitHub (`.env` is ignored by `.gitignore`).
2. Import the project in [Vercel](https://vercel.com/).
3. In Vercel Project Settings → **Environment Variables**, add:
   - `GEMINI_API_KEY` = your Google Gemini API key
   - `GEMINI_MODEL` = `gemini-3.6-flash` (or any supported Gemini Flash model)
4. Deploy. Vercel runs `npm run build` for the React frontend (`dist/`) and routes `/api/*` requests to `api/index.js`.

---

## 8. Limitations & Future Improvements

- **Advisory Only:** Estimates depend on local seed rates, rainfall variability, and mandi prices; farmers should verify soil health and fingerling/hive availability with their local Krishi Vigyan Kendra (KVK).
- **Language Support:** Currently in simple English; future updates can add Hindi and regional Bihar languages (Maithili, Bhojpuri, Magahi) with voice input.
- **KVK & Mandi Integration:** Future versions can connect live Bihar soil health card metrics and district mandi prices.
