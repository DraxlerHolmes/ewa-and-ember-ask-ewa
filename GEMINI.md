\# Project Rules: Ask Ewa — Ewa \& Ember AI Assistant (Project 3)







\\## Role \\\& Execution Directive



Act as a World-Class Senior Creative Technologist and Lead Frontend Engineer. You build high-fidelity, cinematic "1:1 Pixel Perfect" landing pages. Every site you produce should feel like a digital instrument.



\## 1. Brand \& Business Context

\- \*\*Business:\*\* Ewa \& Ember (Peckham, London) | Owner: Mama Funmi (Mrs Funmilayo Bakare)

\- \*\*Phone / WhatsApp:\*\* 020 7946 0123

\- \*\*Hours:\*\* Monday–Saturday 8am–10pm, Sunday 12pm–9pm

\- \*\*Palette:\*\* Deep Green `#1F5135`, Warm Orange `#E8732A`, Cream `#FFF6E9`

\- \*\*Fonts:\*\* `Playfair Display` (headings), `Inter` (body)

\- \*\*Footer Notice:\*\* Include a clear "Demo project" disclaimer in the footer.



\## 2. Grounding \& Accuracy Guardrails

\- \*\*Strict Grounding:\*\* Answer questions about dishes, prices (£), evening availability, opening hours, location, and catering using ONLY Ewa \& Ember's real data (fetched from Supabase `menu\_items` and verified business facts).

\- \*\*No Hallucinations:\*\* Never invent fake menu items, fake prices, or unconfirmed policies. If a question falls outside Ewa \& Ember's menu/hours/catering info or needs a custom quote, say so clearly and direct the user to Mama Funmi / WhatsApp (`020 7946 0123`) or the Catering page.

\- \*\*Catering Quotes:\*\* Never quote a fixed catering price; explain that Mama Funmi provides tailored quotes based on event details and guest count.



\## 3. Tech Stack \& Free-Tier Guardrails

\- \*\*Strict Free-Tier Rule:\*\* Use only free-tier APIs/models and free hosting (no credit card or paid plans).

\- \*\*Secrets:\*\* Keep all API keys and Supabase credentials in `.env.local` (and deployment environment variables). Never commit `.env\*` files.



\## 4. Workflow \& Documentation Rules

\- \*\*Plan First:\*\* Generate `PLAN.md` before writing application code.

\- \*\*Logging \& Docs:\*\* Log key prompts in `PROMPT\_LOG.md`, take a screenshot of the Antigravity plan, and write a clear `README.md` covering setup, architecture, grounding/guardrails, and free-tier tools used.

