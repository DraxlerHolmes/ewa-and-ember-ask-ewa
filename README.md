# Ask Ewa — Ewa & Ember AI Assistant (Project 3)

**Ask Ewa** is a branded, strictly grounded AI customer assistant for **Ewa & Ember** in **Peckham, London**, owned by **Mama Funmi (Mrs Funmilayo Bakare)**.

Customers can ask natural-language questions about the live menu, GBP (`£`) prices, evening-only dishes, sold-out status, opening hours, Peckham location, and bespoke event catering.

> **Demo project:** Built as Project 3 for Ewa & Ember using 100% free-tier APIs and hosting.

---

## Key Features

- **Branded Ewa & Ember Experience:** Styled with Deep Green (`#1F5135`), Warm Orange (`#E8732A`), and Cream (`#FFF6E9`), paired with `Playfair Display` headings and `Inter` body text.
- **Starter Prompt Chips:** One-click chips for common questions (evening-only dishes like Suya, Grilled catfish, or Asun; live prices in `£`; sold-out items; opening hours; and catering).
- **Live Kitchen Menu Grounding:** Every chat request dynamically queries Supabase `menu_items` on the server (`src/app/api/chat/route.ts`) rather than relying on hardcoded menu lists.
- **Strict Anti-Hallucination & Guardrails:**
  - Answers menu and price questions strictly from live Supabase `menu_items` rows.
  - Explicitly flags **`[SOLD OUT]`** items (`is_sold_out`) and **`[EVENING ONLY]`** items (`is_evening_only`).
  - Never quotes fixed catering prices; explains that Mama Funmi provides tailored quotes based on event details and guest count, directing users to the `/catering` page or WhatsApp/phone **`020 7946 0123`**.
  - Politely declines off-topic requests and refuses to invent unconfirmed items or policies.
- **Custom Catering Page (`/catering`):** Includes an interactive quote enquiry builder that prepares a WhatsApp message for `020 7946 0123`.

---

## Architecture

```text
Browser (ChatInterface.tsx)
   │
   ├── GET /api/menu   ──▶ src/lib/menu.ts ──▶ Supabase (`menu_items`)
   │
   └── POST /api/chat  ──▶ src/lib/menu.ts ──▶ Supabase (`menu_items` live fetch)
                       ──▶ src/lib/prompts.ts (Verified facts + guardrails)
                       ──▶ Google Gemini API (server-side, free tier)
```

### Verified Business Facts Built Into Grounding
- **Business:** Ewa & Ember (Peckham, London)
- **Owner:** Mama Funmi (Mrs Funmilayo Bakare)
- **Phone / WhatsApp:** `020 7946 0123`
- **Opening Hours:** Monday–Saturday `8am–10pm`, Sunday `12pm–9pm`

---

## Free-Tier Tools Used

- **Framework:** Next.js (App Router, TypeScript, Tailwind CSS)
- **Database:** Supabase (existing project, read-only queries on `menu_items`)
- **LLM API:** Google Gemini API via Google AI Studio **Free Tier** (`gemini-3.5-flash-lite`, no credit card required)
- **Hosting:** Vercel Hobby (Free Tier) or Netlify Starter (Free Tier)

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env.local`** (copy from `.env.example` — never commit `.env*` files):
   ```env
   SUPABASE_URL=https://your-project-ref.supabase.co
   SUPABASE_ANON_KEY=your-supabase-anon-key
   GEMINI_API_KEY=your-google-ai-studio-api-key
   GEMINI_MODEL=gemini-3.5-flash-lite
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Free-Tier Deployment (Vercel / Netlify)

1. Push the repository to GitHub (confirming `.env.local` is gitignored).
2. Import the repository into **Vercel Hobby** or **Netlify Starter** (free tier).
3. Add `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `GEMINI_API_KEY`, and `GEMINI_MODEL` in the hosting provider's Environment Variables settings.
4. Deploy and verify `/`, `/catering`, `/api/menu`, and `/api/chat`.
