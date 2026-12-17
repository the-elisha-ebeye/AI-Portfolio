# Elisha Ebeye — AI Engineering Portfolio

Personal website and client-acquisition site for Elisha Ebeye, AI Engineer & Business Automation
Specialist.

## Stack

- Next.js 16 (App Router, Cache Components) with TypeScript
- Tailwind CSS 4 (design tokens in `src/app/globals.css`)
- Framer Motion (loaded with `LazyMotion`; respects `prefers-reduced-motion`)
- Lucide icons, React Hook Form + Zod, Resend for email
- Vitest for tests, ESLint and Prettier for quality

## Commands

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # serve the production build
npm run check        # typecheck + lint + format check + tests
```

## Environment variables

Copy `.env.example` to `.env.local`. All are read on the server only.

| Variable             | Purpose                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------ |
| `SITE_URL`           | Public origin for canonical URLs, sitemap and Open Graph. Defaults to the existing domain. |
| `RESEND_API_KEY`     | Resend API key. Without it, the contact form reports that delivery is unavailable.         |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend (or `onboarding@resend.dev` for testing).            |
| `CONTACT_TO_EMAIL`   | Inbox that receives enquiries.                                                             |

The contact form never shows success unless Resend accepted the email. If delivery is not
configured or fails, the visitor is told the enquiry was not sent and is offered a pre-filled
email instead.

## Structure

```
src/
  app/                  routes, metadata routes (sitemap, robots, OG image), API route
    api/contact/        enquiry endpoint: origin check, rate limit, honeypot, Zod validation
  components/
    layout/             header and footer
    sections/           page sections (hero, services, projects, ...)
    interactive/        solutions explorer, AI opportunity finder
    visuals/            hero orchestration visual, conceptual project illustrations
    contact/            enquiry form
    ui/                 buttons, section shell, badges, brand mark
  content/              all site copy as typed data (projects, services, insights, ...)
  lib/                  contact schema, email delivery, rate limiter, finder rules, SEO helpers
tests/                  Vitest unit and route tests
```

### Adding content

- **Insight article:** append an entry to `articles` in `src/content/insights.ts`. It gets a page,
  sitemap entry and metadata automatically.
- **Project:** append to `projects` in `src/content/projects.ts` and add a visual in
  `src/components/visuals/project-visual.tsx`.

## Honesty rules for content

Project capabilities were verified against each project's own repository. Visuals are
conceptual illustrations, labelled as such. Interactive demos run in the browser, call no AI and
say so. Don't add testimonials, client logos, statistics or dates that aren't real.

## Notes

- The rate limiter is in memory, so on serverless hosting each instance keeps its own count.
  Use a shared store (for example Redis) if stricter limits are needed.
- No Content-Security-Policy header is set: a strict CSP needs per-request nonces, which would
  make every page dynamic. Other security headers are set in `next.config.ts`.
