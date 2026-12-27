# EKnowFX — Design System, Sitemap & Content Architecture

## 1. Visual Identity & Design Tokens

EKnowFX's design system is built **dark-first** around the recovered official E-KNOW FX brand identity (`#3A4392` Deep Royal Indigo) elevated with institutional obsidian-navy surfaces and restrained champagne gold accents (nodding to EKnowFX's core focus on Currency Pairs & Gold `XAUUSD`).

### Core Color Tokens (`src/app/globals.css`)

| Token | Hex / Value | Role |
|---|---|---|
| `--bg-canvas` | `#06080F` | Primary page canvas (deep institutional obsidian) |
| `--bg-surface` | `#0C111E` | Cards, elevated panels, navigation backdrop |
| `--bg-surface-elevated` | `#12192B` | Interactive panels, dropdowns, modals, code/chart frames |
| `--bg-surface-subtle` | `#090D17` | Alternating section contrast bands |
| `--brand-indigo` | `#3A4392` | Official EKnowFX logo brand primary |
| `--brand-indigo-bright` | `#5E6AE8` | Accessible dark-mode interactive primary, focus rings, active highlights |
| `--brand-indigo-soft` | `#8E98FF` | Subtle badge labels and inline links on dark surfaces |
| `--brand-gold` | `#C9A45C` | Restrained institutional metallic gold (eyebrows, XAUUSD highlights, premium accents) |
| `--brand-gold-soft` | `#E3C789` | Gold hover / subtle numeric emphasis |
| `--text-primary` | `#F4F6FB` | High-contrast headings & primary copy (>15:1 contrast on canvas) |
| `--text-secondary` | `#9CA8C4` | Body copy & descriptions (>7:1 contrast on canvas) |
| `--text-muted` | `#697696` | Metadata, captions, timestamps, legal microcopy |
| `--border-subtle` | `rgba(148, 163, 210, 0.12)` | Hairline structural card & grid borders |
| `--border-strong` | `rgba(148, 163, 210, 0.24)` | Hover borders, active inputs, architectural dividers |
| `--signal-bull` | `#16B981` | Illustrative bullish candlesticks & positive risk readouts |
| `--signal-bear` | `#E05263` | Illustrative bearish candlesticks, stop-loss indicators, validation errors |

### Typography System
- **Display & Headings:** `Space Grotesk` (weights 500, 600, 700; tight institutional tracking `-0.025em`)
- **Body & UI:** `Inter` (weights 400, 500, 600; clean legibility, `1.65` line-height)
- **Financial Figures & Data:** `JetBrains Mono` (tabular numerals `font-variant-numeric: tabular-nums` for prices, pip distances, lot sizes, and calculator readouts)

### Architectural Rules
- **Border Radius:** Disciplined `6px`–`12px` architectural corners (never bloated `rounded-3xl` bubbles or overuse of pill buttons).
- **Surface Language:** Subtle `1px` hairline borders, faint institutional coordinate grids, restrained single-source radial glows (max 8–12% opacity), zero excessive glassmorphism or noisy neon gradients.
- **Motion:** Purposeful Framer Motion (`motion/react`) entrance reveals (`opacity` + `12px` Y-shift), animated illustrative candlestick/structure SVG graphics, smooth accordion transitions, all automatically respecting `prefers-reduced-motion`.

---

## 2. Complete Site Map & Route Inventory

### Public Pages (21 Route Patterns)
1. `/` — **Homepage** (15-section conversion & authority architecture)
2. `/about` — **About EKnowFX** (Mission, vision, institutional philosophy, learning standards, branch overview)
3. `/academy` — **Trading Academy** (All published training programmes with level/format filtering)
4. `/academy/[slug]` — **Individual Programme Details** (Curriculum modules, outcomes, format, duration/price when confirmed, direct pre-selected Enroll CTA)
5. `/strategies` — **Trading Frameworks Overview** (Zoning Strategy, Smart Money Concepts, Trend Analysis, Price Action)
6. `/strategies/[slug]` — **Individual Strategy Deep Dive** (Interactive SVG chart diagram, structural rules, risk principles, related programmes)
7. `/market-analysis` — **Market Analysis Hub** (Filterable by instrument: XAUUSD, EURUSD, GBPUSD, USDJPY; clearly labelled sample/educational outlooks)
8. `/market-analysis/[slug]` — **Individual Market Analysis Report** (Instrument specs, bias, chart visual, structural thesis, risk considerations, analyst attribution)
9. `/team` — **Leadership & Mentors** (Verified/flagged historical team cards, training standards, mentorship ethos)
10. `/team/[slug]` — **Individual Mentor Profile** (Role, focus areas, teaching philosophy, verification note, consultation CTA)
11. `/tools` — **Trading Tools Hub** (Position Size Calculator & future tools roadmap)
12. `/tools/position-size-calculator` — **Interactive Position Size Calculator** (Full broker-configurable FX & Gold calculator with step-by-step math breakdown)
13. `/blog` — **Educational Resources & Blog** (Category filters, reading time, original institutional forex education articles)
14. `/blog/[slug]` — **Individual Educational Article** (Structured typography, table of takeaways, risk note, related reading)
15. `/faqs` — **Frequently Asked Questions** (Categorized accessible accordion + direct admissions escalation)
16. `/contact` — **Contact & Training Centres** (Direct contact form, verified WhatsApp channel, Telegram community, branch locations with confirmation status)
17. `/enroll` — **Structured Enrollment Flow** (Programme pre-selection via `?programme=slug`, validation, spam honeypot, DB persistence, WhatsApp follow-up)
18. `/privacy-policy` — **Privacy Policy** (NDPA-aligned draft prepared for legal review)
19. `/terms-of-use` — **Terms of Use** (Educational scope, IP, limitations, prepared for legal review)
20. `/risk-disclaimer` — **Trading Risk Disclaimer** (Prominent financial education & leverage risk disclosure)
21. `/not-found` — **Custom 404 Page** (Branded recovery navigation back to Academy, Tools, and Home)

### Authenticated Admin Dashboard (`/admin/*`)
- `/admin/login` — Secure credential login (PBKDF2/scrypt password hashing + signed `HttpOnly` JWT session cookie)
- `/admin` — Overview metrics (leads, subscribers, published vs draft counts, recent applications)
- `/admin/enrollments` — Lead management, status updates (`NEW`, `CONTACTED`, `ENROLLED`, `ARCHIVED`), notes, CSV export
- `/admin/programmes` — Full CRUD for training programmes, pricing, availability, draft/published states
- `/admin/strategies` — Manage trading framework descriptions and publication states
- `/admin/market-analysis` — Publish & edit educational market outlooks
- `/admin/blog` — Create, edit, draft/publish educational articles
- `/admin/team` — Manage team members, verification badges, roles, bios, social links
- `/admin/testimonials` — Approve, publish, or hide student testimonials
- `/admin/faqs` — Manage FAQ entries and ordering
- `/admin/branches` — Manage Ibadan, Benin City, and future branch details & publication status
- `/admin/newsletter` — View & export newsletter subscribers, unsubscribe management
- `/admin/media` — Manage media assets & external/uploaded asset URLs
- `/admin/settings` — Editable contact phone/WhatsApp, email, social links, homepage statistics toggle, announcement bar, and global SEO metadata

### Technical & SEO Routes
- `/sitemap.xml` — Dynamic XML sitemap generated from published DB records
- `/robots.txt` — Search engine directives (blocks `/admin/*` and `/api/*`)
- `/api/enrollments` — Validated lead submission & admin listing/export
- `/api/contact` — Contact message submission
- `/api/newsletter` — Newsletter subscribe & unsubscribe endpoint
- `/api/auth/login`, `/api/auth/logout`, `/api/auth/me` — Admin authentication endpoints
- `/api/admin/[resource]` — Authenticated admin CRUD APIs with Zod validation
