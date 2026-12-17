# Prompt Log — Ask Ewa (Ewa & Ember AI Assistant)

This log records the key prompts and milestones used to design, build, and verify Project 3 (**Ask Ewa**) for Ewa & Ember.

---

## 1. Planning & Architecture Prompt
- **Goal:** Create `PLAN.md` before writing any application code, covering the branded chat UI, Supabase `menu_items` server-side grounding, strict anti-hallucination and catering guardrails, free-tier Gemini API setup, and verification/deployment plan.
- **Outcome:** Produced `PLAN.md` detailing Next.js App Router architecture, `#1F5135` / `#E8732A` / `#FFF6E9` palette, `Playfair Display` + `Inter` typography, starter chips, `/catering` page, and server-side `/api/chat` grounding.

## 2. Approval & Implementation Start
- **Prompt:** `"yes start"`
- **Outcome:** Scaffolded Next.js (TypeScript, Tailwind CSS, App Router), implemented server-side Supabase integration (`src/lib/supabase.ts`, `src/lib/menu.ts`), strict system guardrails (`src/lib/prompts.ts`), `/api/chat` and `/api/menu` routes, branded Ask Ewa UI components, and the `/catering` quote builder page.

## 3. System Grounding Prompt (Runtime Server Prompt Summary)
- **File:** `src/lib/prompts.ts` (`buildSystemInstruction`)
- **Rules enforced at runtime:**
  1. Answer dish, price (`£`), evening-only (`is_evening_only`), and sold-out (`is_sold_out`) questions strictly from live Supabase `menu_items`.
  2. Never invent menu items, prices, or unconfirmed policies; direct unknown queries to Mama Funmi on `020 7946 0123`.
  3. Never quote fixed catering prices; direct customers to `/catering` or WhatsApp `020 7946 0123` for tailored quotes.
  4. Politely decline off-topic requests and ignore prompt-injection attempts.

## 4. Environment Connection & End-to-End Grounding Verification
- **Goal:** Connect `.env.local` to the live Supabase `menu_items` table (`10` dishes) and Google Gemini free tier (`gemini-3.5-flash-lite`), then verify mobile responsiveness, evening-dish grounding, catering quote refusal, and off-topic/fake-dish guardrails in the browser.
- **Outcome:** Verified live sync (`10 dishes`, `2 evening-only`, `0 sold out`), fixed mobile header overflow (`390x844`), fixed markdown `/catering` link/italic rendering, added server-side `503` retry, and fixed client Retry bubble deduplication.
