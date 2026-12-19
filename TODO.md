# Follow-ups

Things to fix, confirm or add before (and after) the site goes live.

## Needs you (content and decisions)

- [ ] **Professional photo** for the About section (it currently uses the EE monogram).
- [ ] **Confirm the availability line** in the hero: "Open to new client projects and AI engineering roles."
- [ ] **Confirm client naming:** HADI is named on the site; the HokmAI pilot business is not. Check both
      clients are comfortable with how their projects are described.
- [ ] **Real product visuals:** replace the conceptual illustrations with sanitised screenshots (demo
      data only, no guest or customer records) once available.
- [ ] **HokmAI public link:** add one if a demo or public repo ever exists (the repo is private).
- [ ] **Review the 5 Insights articles** and edit them into your own voice. Add publication dates
      only when they are actually published.
- [ ] **Confirm the domain.** The new site is deployed to the existing Vercel project
      `elishaebeye` (https://elishaebeye.vercel.app), replacing the old portfolio there. That project's
      Git connection still points at `the-elisha-ebeye/Portfolio-site`: reconnect it to `AI-Portfolio`
      (or disconnect it) so a push to the old repo can't redeploy the old site.

## Setup before launch

- [ ] Create a Resend account, verify a sending domain, and set `RESEND_API_KEY`,
      `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL` (see `.env.example`). Until then the form
      honestly reports that it can't send and offers a pre-filled email.
- [ ] Send one real test enquiry after configuring Resend (only the mocked path is tested).
- [x] Deploy to Vercel with `SITE_URL` set. Add the Resend variables there once ready.
- [ ] Submit the sitemap to Google Search Console.

## Engineering improvements

- [ ] Shared rate-limit store (for example Upstash Redis). The in-memory limiter counts per
      server instance on serverless hosting.
- [ ] Content-Security-Policy header. Needs per-request nonces, which makes pages dynamic, so
      weigh the trade-off first.
- [ ] Commit Playwright end-to-end tests (navigation, mobile menu, finder → contact prefill,
      form errors). The browser QA so far used throwaway scripts outside the repo.
- [ ] Optional bot protection (Cloudflare Turnstile) if spam gets past the honeypot and timing check.
- [ ] Privacy-friendly analytics (for example Vercel Analytics or Plausible) to measure enquiries.
- [ ] Check the scroll position when opening `/services#<service>` links from the footer. In QA the
      target landed lower than the intended offset.

## Design polish

- [ ] Revisit the Kestrel reference (jiro.build) in a browser. Its design couldn't be loaded
      during the build, so the site follows the brief's dark direction instead.
- [ ] Solutions explorer on mobile: make it more obvious that the area tabs scroll sideways.
- [ ] Hero example buttons wrap onto two lines at 375–390px; consider shorter labels.
- [ ] Articles are short (1–2 minute reads); expand the strongest ones.
- [ ] Consider a light-weight "how I work" or process visual on the homepage (the process section
      currently lives only on `/services`).

## Later

- [ ] More case studies as projects are completed (for example CleanEX, Nelson Bookstore).
- [ ] Update HokmAI and forex case studies as milestones land (backtest engine, AI assistant).
- [ ] Move skills from "currently developing" to "used in my project work" as they're used for real.
