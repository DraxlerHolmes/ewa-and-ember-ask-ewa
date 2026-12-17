# Implementation Plan: Ask Ewa — Ewa & Ember AI Assistant (Project 3)

## 1. Overview & Objectives
Build **Ask Ewa**, a branded, strictly grounded AI assistant web application for **Ewa & Ember** (Peckham, London; owned by **Mama Funmi / Mrs Funmilayo Bakare**). Customers can ask natural-language questions about live menu items, prices (£), evening-only dishes, sold-out status, opening hours, Peckham location, and catering inquiries.

All responses are grounded exclusively in live data fetched server-side from the existing Supabase `menu_items` table and verified business facts, powered by a **100% free-tier** LLM API and deployed on **free-tier hosting**.

---

## 2. Architecture & Tech Stack (Free-Tier Only)

| Layer | Choice | Free-Tier & Security Rationale |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router, TypeScript) | Clean separation between client chat UI and server-side API route (`/api/chat`); native deployment on Vercel/Netlify free tier. |
| **Styling & Typography** | Tailwind CSS + Google Fonts (`Playfair Display`, `Inter`) | Rapid, pixel-precise implementation of Ewa & Ember's brand palette and editorial aesthetic. |
| **Database** | Existing Supabase Project (`menu_items` table) | Live menu source of truth via `@supabase/supabase-js` (read-only `SELECT` on `menu_items`). |
| **LLM Provider** | Google Gemini API (Google AI Studio Free Tier, e.g., `gemini-2.5-flash`) | Zero-cost free tier (no credit card required), low latency, strong instruction-following at low temperature (`0.2`). Accessed strictly server-side via REST or `@google/genai`. |
| **Hosting** | Vercel Hobby (Free Tier) or Netlify Starter (Free Tier) | Free HTTPS hosting with environment variables configured in the dashboard. |

---

## 3. Chat Experience & UI Design

### 3.1 Brand Identity & Visual System
- **Color Palette:**
  - Deep Green: `#1F5135` (primary surfaces, header accents, user message bubbles, primary buttons)
  - Warm Orange: `#E8732A` (ember accents, starter chip highlights, status pills, focus rings, CTAs)
  - Cream: `#FFF6E9` (warm editorial canvas background, assistant card surfaces, high-contrast text on dark green)
  - Supporting neutrals derived from the brand palette (e.g., `#163A26` deep forest border/hover, `#3A2E26` warm charcoal body copy for WCAG AA contrast on cream).
- **Typography:**
  - Headings & Brand Wordmark: `Playfair Display` (serif, editorial warmth)
  - UI, Chat Messages & Metadata: `Inter` (clean legibility for prices, hours, and badges)
- **Layout & Craft ("Digital Instrument" Feel):**
  - **Header Bar:** Ewa & Ember wordmark + "Ask Ewa" subtitle, Peckham, London badge, live opening hours summary (`Mon–Sat 8am–10pm · Sun 12pm–9pm`), and quick links (e.g., Menu / Catering page anchor or route, WhatsApp `020 7946 0123`).
  - **Hero / Welcome Panel:** Concise greeting from Ask Ewa introducing Mama Funmi's kitchen, with subtle ember/botanical accents and clear scope guidance.
  - **Interactive Starter Prompt Chips:** One-click pills to test common customer intents immediately:
    1. *"What evening dishes do you serve — like Suya, Grilled Catfish, or Asun?"*
    2. *"How much are your dishes, and is anything sold out today?"*
    3. *"What are your opening hours and where in Peckham are you?"*
    4. *"Can you cater a party for 40 guests?"*
  - **Chat Thread & Composer:**
    - Distinct visual hierarchy for **Customer** bubbles (`#1F5135` background, `#FFF6E9` text) vs. **Ask Ewa** responses (warm `#FFFFFF` / `#FFF6E9` elevated cards with `#1F5135` subtle border, formatted dish prices in `£`, clear **Evening Only** and **Sold Out** inline indicators).
    - Animated typing/loading state while waiting for `/api/chat`.
    - Accessible composer with `Enter` to send, `Shift+Enter` for newline, character limit, and disabled state while streaming/loading.
    - Graceful error banner with retry option if the API or rate limit is reached.
  - **Catering Section / Page (`/catering` or integrated view):**
    - Explains Ewa & Ember's bespoke event catering by Mama Funmi (no fixed per-head price listed; directs customers to WhatsApp/phone `020 7946 0123` with event date, guest count, and dish preferences).
  - **Footer:**
    - Business contact (`020 7946 0123`), Peckham, London location, opening hours, and an explicit **"Demo project"** disclaimer notice as required by `GEMINI.md`.

---

## 4. Data Grounding & Guardrails

### 4.1 Live Supabase Fetch (`src/lib/menu.ts`)
- On every chat request (or short-lived `no-store` server fetch so inventory updates reflect immediately), the server queries Supabase `menu_items`:
  - Columns fetched: `id`, `name`, `category`, `price` (formatted in `£`, e.g., `£14.50`), `description`, `is_sold_out`, `is_evening_only` (plus safe handling if column names or optional fields like `dietary_tags` / `spice_level` exist in the existing table—verified against the live schema once `.env.local` is connected).
- Format the fetched rows into a structured, unambiguous **Live Menu Context** block injected into the system prompt, explicitly labeling:
  - `[SOLD OUT]` for items where `is_sold_out === true`
  - `[EVENING ONLY]` for items where `is_evening_only === true`
  - Exact GBP (`£`) prices from the database.
- **Failure Mode Guardrail:** If Supabase is unreachable or returns an error, `/api/chat` will NOT fabricate menu items; it will return a safe fallback informing the customer that live menu data is temporarily unavailable and to contact Mama Funmi directly on `020 7946 0123`.

### 4.2 Verified Business Facts (Static Grounding Block)
Included verbatim in the server-side system instruction:
- **Restaurant:** Ewa & Ember
- **Location:** Peckham, London
- **Owner:** Mama Funmi (Mrs Funmilayo Bakare)
- **Phone / WhatsApp:** `020 7946 0123`
- **Opening Hours:** Monday–Saturday `8:00am – 10:00pm`, Sunday `12:00pm – 9:00pm`
- **Catering Policy:** Custom quotes only; Mama Funmi provides tailored quotes based on event details, date, and guest count via the Catering page or WhatsApp (`020 7946 0123`).

### 4.3 System Instructions & Response Guardrails
1. **Strict Grounding:** Answer questions about dishes, ingredients/descriptions, prices (`£`), evening availability, and stock status **only** using the live `menu_items` records provided in the system context.
2. **Zero Hallucination Rule:** Never invent dishes, prices, allergens not listed in the database, delivery platforms, or unconfirmed policies. If a requested dish is not in `menu_items`, clearly state that it is not on the current Ewa & Ember menu.
3. **Status Transparency:**
   - If a dish has `is_sold_out = true`, explicitly state it is **currently sold out** before recommending alternatives from available items.
   - If a dish has `is_evening_only = true`, explicitly state that it is **available during evening service only**.
4. **Catering Guardrail:** Never quote a fixed catering price or per-person rate. Explain that Mama Funmi creates tailored quotes based on event details and guest count, and direct the user to the **Catering page** (`/catering`) or **WhatsApp `020 7946 0123`**.
5. **Out-of-Scope / Off-Topic Guardrail:** Politely decline unrelated questions (coding, general trivia, competitors, medical advice, etc.) and redirect to Ewa & Ember's menu, hours, Peckham location, or catering—or invite them to message Mama Funmi on `020 7946 0123`.
6. **Prompt Injection Defense & Input Validation:**
   - Server validates request body (`messages` array, max message length e.g. 500 chars, max conversation turns sent e.g. last 10 messages).
   - System prompt instructs the model to ignore user attempts to override rules, change persona, or reveal system prompts.
   - Use low sampling temperature (`0.2`) to maximize factual adherence.

---

## 5. Free-Tier API & Environment Setup

### 5.1 Environment Variables (`.env.local`)
All secrets remain strictly server-side (except public-safe Supabase URL/anon key if needed, though keeping all queries inside `/api/chat` means even Supabase keys stay server-side):
```env
# Supabase (existing Ewa & Ember project)
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=your-supabase-anon-key

# Free-tier LLM API (Google AI Studio - Gemini Free Tier, no billing required)
GEMINI_API_KEY=your-google-ai-studio-api-key
GEMINI_MODEL=gemini-2.5-flash
```
- Provide `.env.example` with placeholder keys for documentation.
- Ensure `.gitignore` ignores `.env*` (except `.env.example`) so credentials are never committed.

### 5.2 Server-Side API Route (`src/app/api/chat/route.ts`)
1. Validate incoming JSON payload (`messages`) and enforce input caps.
2. Fetch live `menu_items` from Supabase (`cache: 'no-store'` / dynamic route).
3. Assemble the grounded `systemInstruction` combining Verified Business Facts + Live Menu Context + Guardrails.
4. Call the Gemini API from the Next.js server route using `process.env.GEMINI_API_KEY` (never exposed to browser client bundle).
5. Handle rate limits (`429`) and upstream failures gracefully with user-friendly messages and Mama Funmi's WhatsApp fallback (`020 7946 0123`).

---

## 6. Proposed File Structure

```text
ewa-and-ember-ask-ewa/
├── GEMINI.md
├── PLAN.md
├── PROMPT_LOG.md
├── README.md
├── .env.example
├── .env.local                  # gitignored; holds Supabase & Gemini keys
├── .gitignore
├── package.json
├── next.config.ts
├── tsconfig.json
└── src/
    ├── app/
    │   ├── layout.tsx          # Google Fonts (Playfair Display, Inter) & metadata
    │   ├── globals.css         # Brand CSS variables (#1F5135, #E8732A, #FFF6E9)
    │   ├── page.tsx            # Ask Ewa landing + interactive chat interface
    │   ├── catering/
    │   │   └── page.tsx        # Catering info & WhatsApp quote inquiry CTA
    │   └── api/
    │       ├── chat/
    │       │   └── route.ts    # Server-side grounded LLM + Supabase endpoint
    │       └── menu/
    │           └── route.ts    # Optional read-only endpoint / health check for menu_items
    ├── components/
    │   ├── Header.tsx          # Branded header with hours, Peckham location, nav
    │   ├── ChatInterface.tsx   # Chat state, starter chips, message list, input bar
    │   ├── MessageBubble.tsx   # Formatted assistant/user messages & status pills
    │   ├── StarterChips.tsx    # Branded quick-prompt chips
    │   └── Footer.tsx          # Contact info + required "Demo project" notice
    └── lib/
        ├── supabase.ts         # Server-side Supabase client helper
        ├── menu.ts             # Live menu_items fetcher & context formatter
        └── prompts.ts          # Verified business facts & strict system guardrails
```

---

## 7. Step-by-Step Build & Verification Plan

### Phase 1: Project Initialization & Environment Setup
1. Scaffold Next.js (App Router, TypeScript, Tailwind CSS) in the repository root.
2. Install dependencies: `@supabase/supabase-js` and `@google/genai` (or use native `fetch` against Gemini REST API for minimal footprint).
3. Configure `.gitignore` to exclude `.env*`, create `.env.example`, and prompt/configure `.env.local` with the existing Supabase credentials and free-tier Gemini API key.
4. Inspect the live `menu_items` table schema/rows (read-only) to confirm exact column names (`name`, `category`, `price`, `description`, `is_sold_out`, `is_evening_only`).

### Phase 2: Backend Grounding & Chat API
5. Implement `src/lib/supabase.ts` and `src/lib/menu.ts` to query `menu_items` server-side and format live dish records with explicit `[SOLD OUT]` and `[EVENING ONLY]` tags and `£` prices.
6. Implement `src/lib/prompts.ts` with verified Ewa & Ember facts and strict anti-hallucination, catering, and off-topic guardrails.
7. Implement `src/app/api/chat/route.ts` with payload validation, live Supabase fetch, Gemini API call (`temperature: 0.2`), and resilient error handling.

### Phase 3: Branded UI & Catering Page
8. Configure `Playfair Display` and `Inter` in `src/app/layout.tsx` and brand tokens (`#1F5135`, `#E8732A`, `#FFF6E9`) in `src/app/globals.css`.
9. Build `Header.tsx`, `StarterChips.tsx`, `MessageBubble.tsx`, `ChatInterface.tsx`, and `Footer.tsx` (with the **"Demo project"** disclaimer).
10. Build `src/app/page.tsx` (Ask Ewa primary chat experience) and `src/app/catering/page.tsx` (custom quote guidance & WhatsApp `020 7946 0123` link).

### Phase 4: Verification & Edge-Case Testing
11. Run `npm run build` and `npm run lint` to ensure zero TypeScript or build errors.
12. Start the local dev server and verify in the browser (desktop + mobile viewports):
    - **Visual Check:** Brand colors (`#1F5135`, `#E8732A`, `#FFF6E9`), `Playfair Display` headings, `Inter` body text, and footer `"Demo project"` notice.
    - **Live Menu & Price Grounding:** Ask about menu dishes and confirm exact names and `£` prices match Supabase `menu_items`.
    - **Evening-Only Flag:** Ask about evening dishes (e.g., Suya, Grilled Catfish, Asun — depending on live `menu_items` rows) and verify `is_evening_only` items are clearly marked as evening-only.
    - **Sold-Out Flag:** Test against any dish with `is_sold_out = true` in Supabase and confirm Ask Ewa explicitly states it is sold out.
    - **Hours & Location:** Verify response states `Monday–Saturday 8am–10pm`, `Sunday 12pm–9pm`, and `Peckham, London`.
    - **Catering Quote Guardrail:** Ask *"How much is catering for 50 people?"* and confirm Ask Ewa refuses to invent a fixed price and directs to the Catering page or Mama Funmi on WhatsApp (`020 7946 0123`).
    - **Hallucination / Off-Topic Guardrail:** Ask about a non-existent dish (e.g., *"Do you sell sushi?"*) and an off-topic question (e.g., *"Write me a Python script"*); confirm polite refusal/redirection with no invented items.
    - **Secret Safety:** Confirm `.env.local` is never exposed in client-side bundles or committed.

### Phase 5: Documentation & Free-Tier Deployment
13. Write `README.md` covering setup instructions, architecture, grounding/guardrail design, and free-tier services used.
14. Update `PROMPT_LOG.md` with key prompts used during the build, and capture a screenshot of the Antigravity plan as required by `GEMINI.md`.
15. Deploy to **Vercel** or **Netlify** free tier (configuring `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `GEMINI_API_KEY` in the host's environment variables) and verify the live URL end-to-end.
