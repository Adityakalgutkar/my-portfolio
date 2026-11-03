# adityakalgutkar.com

Portfolio of Aditya Kalgutkar, freelance web developer, plus a separate
chess-themed site at `/chess`.

Built with Next.js (App Router), React, TypeScript and Tailwind CSS v4.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
npx tsx scripts/chess-perft.ts   # chess rules-engine self test
```

## Where things live

| Path | What it is |
| --- | --- |
| `lib/data.ts` | All portfolio copy: projects, services, FAQs, contact details, availability switch |
| `components/site/` | Portfolio sections (nav, hero, build viewer, work, services, about, FAQ, contact, footer) |
| `app/chess/`, `components/chess/` | The Chess site: story, boards, puzzle, full-game dialog |
| `lib/chess/engine.ts` | Dependency-free chess rules engine (legal moves, castling, en passant, promotion, check/mate, SAN, FEN) |
| `lib/chess-data.ts` | The Scholar's Mate line the site plays, and chess-site copy |
| `app/api/contact/route.ts` | Enquiry endpoint (Resend) shared by both contact forms |

## Environment variables

| Name | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key for the contact form |
| `CONTACT_EMAIL` | Inbox that receives enquiries |
| `CONTACT_FROM` | Optional sender, e.g. `Portfolio <hello@adityakalgutkar.com>` once the domain is verified in Resend. Defaults to `onboarding@resend.dev` |

## Editing content

- Mark yourself unavailable: set `SITE.available = false` in `lib/data.ts`.
- Add a project: add an entry to `PROJECTS` with a screenshot in
  `public/images/projects/`. Add its slug to `FEATURED` for a full case study.
- The hero's "plan vs shipped" viewer uses each project's `blueprint`
  rectangles (percent of the screenshot).
