/**
 * Project case studies. Every capability listed here was verified against the
 * project's own repository and documentation. Visuals on the site are original
 * conceptual illustrations, not product screenshots, and are labelled so.
 */
export type ProjectStatus = {
  label: string;
  tone: "progress" | "complete" | "research";
};

export type CaseSection = {
  title: string;
  items: { name: string; detail: string }[];
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  status: ProjectStatus;
  kind: string;
  visual: "hokmai" | "hadi" | "forex";
  stack: string[];
  problem: string;
  approach: string[];
  capabilities: CaseSection;
  decisions: CaseSection;
  notBuilt: string[];
  value: string;
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "hokmai",
    name: "HokmAI",
    tagline: "AI marketing and sales workspace for service businesses",
    summary:
      "An AI-powered marketing and sales platform that helps a service business capture enquiries, qualify leads, prepare quotes, follow up on time and plan marketing from its own records.",
    status: { label: "In development · pilot stage", tone: "progress" },
    kind: "AI product · principal project",
    visual: "hokmai",
    stack: [
      "Node.js",
      "JavaScript (ES modules)",
      "PostgreSQL",
      "PostgreSQL full-text search",
      "OpenAI API",
      "JSON Schema structured output",
      "PDFKit",
      "Progressive Web App",
      "node:test",
    ],
    problem:
      "Small service businesses win most of their work through conversations on WhatsApp and Instagram. Details arrive scattered across messages, quotes are rebuilt by hand, follow-ups depend on memory, and marketing decisions are rarely connected to what actually produced bookings. Generic chatbots don't help: they can sound fluent while knowing nothing about the business's prices, policies or rules.",
    approach: [
      "HokmAI combines deterministic business logic with model reasoning, using the language model only where understanding natural language adds value. Pricing, qualification, sales stages and dates are handled by tested rules; AI reads messages, explains recommendations and drafts content.",
      "The owner stays in control. AI-extracted details are marked for checking, prices are never invented, and nothing is sent to a customer automatically. It is being piloted by a real events business, and the owner runs it from a phone.",
    ],
    capabilities: {
      title: "What is implemented",
      items: [
        {
          name: "Enquiry capture from real messages",
          detail:
            "Paste a WhatsApp or Instagram message and the AI extracts the customer's requirements into a structured record. Every AI-read field is marked for review before saving.",
        },
        {
          name: "Lead qualification and sales pipeline",
          detail:
            "Qualification is calculated from the enquiry, kept separate from the owner-controlled sales status, and shown in a pipeline with deals at risk.",
        },
        {
          name: "Best next step",
          detail:
            "For each open sale: what is in the way, one suggested next step with the reasoning, and what to do if the customer doesn't reply.",
        },
        {
          name: "Quote engine and shareable quotations",
          detail:
            "Proposes quote lines from the price list but treats catalogue prices as suggestions until confirmed. Produces a customer-facing quotation and PDF.",
        },
        {
          name: "Bookings, payments and follow-ups",
          detail:
            "Bookings created only from sent quotes, payments recorded as received or awaiting confirmation, and follow-ups scheduled in the business's time zone.",
        },
        {
          name: "Ask HokmAI copilot",
          detail:
            "Common requests are answered by fast rule-based routing without an AI call; business questions are answered from the business's own knowledge files.",
        },
        {
          name: "Strategy copilot with cited sources",
          detail:
            "Upload books, notes and articles (PDF, text, Markdown). Passages are indexed with PostgreSQL full-text search and answers cite the source they came from.",
        },
        {
          name: "Marketing strategy and Content Studio",
          detail:
            "Campaign plans based on findings from the business's own records, and post drafts written to a saved brand profile for the owner to approve.",
        },
      ],
    },
    decisions: {
      title: "Engineering decisions",
      items: [
        {
          name: "Privacy at the provider boundary",
          detail:
            "Every AI request passes through one privacy module that removes recorded customer names, handles, email addresses and phone numbers before anything leaves the server.",
        },
        {
          name: "Enforced AI spending limit",
          detail:
            "Each request reserves its maximum possible cost first and is sent only if it fits under the monthly limit; actual token usage then sets the real cost.",
        },
        {
          name: "Secure owner sessions",
          detail:
            "Passcode sign-in with server-side sessions where only a hash of the token is stored, an attempt limit and sign-out that ends the session everywhere.",
        },
        {
          name: "Extensive automated testing",
          detail:
            "Over 900 automated tests cover the business rules and every API endpoint, including checks that one business can never see another's records.",
        },
      ],
    },
    notBuilt: [
      "Automatic import from WhatsApp or Instagram. Enquiries are logged by the owner.",
      "Direct posting to social platforms. Posting is manual and recorded.",
      "Taking card payments or reading bank accounts.",
    ],
    value:
      "Every enquiry gets a record and a next step, quotes stay consistent with the price list, and marketing advice is grounded in the business's own data rather than generic tips.",
    note: "The source repository is private. Business and customer data from the pilot is not shown.",
  },
  {
    slug: "hadi-apartments",
    name: "HADI Apartments Management System",
    tagline: "Property operations platform for a serviced-apartment business",
    summary:
      "A full property management application for furnished apartments covering bookings, guests, check-in and check-out, inspections, housekeeping, maintenance, payments and reporting.",
    status: { label: "Built · private client system", tone: "complete" },
    kind: "Operational software",
    visual: "hadi",
    stack: [
      "Next.js 15 (App Router)",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "Tailwind CSS",
      "Vitest",
      "Playwright",
      "PDFKit",
      "ExcelJS",
    ],
    problem:
      "Running short stays and long-term rentals across several apartments means juggling bookings, deposits, cleaning, inspections, generator fuel, stock and maintenance. Spreadsheets and chat groups make double bookings, untracked payments and missed turnovers likely, and leave the owner without a reliable view of the business.",
    approach: [
      "One application models the whole operation, from enquiry to checkout to turnover. Every figure on the dashboard is calculated from stored records and explained on the page, so the owner can trust what they see.",
      "The system was designed around how the property is actually run: guided step-by-step check-in for managers on a phone, a calendar that warns when an apartment isn't ready for the next arrival, and reports the owner can export.",
    ],
    capabilities: {
      title: "What is implemented",
      items: [
        {
          name: "Bookings and calendar",
          detail:
            "Short stays and long-term rentals in one model with nightly to yearly pricing, deposits, extensions and conflict checks, shown on a month, week or agenda calendar.",
        },
        {
          name: "Guided check-in and check-out",
          detail:
            "Step-by-step screens for payment and deposit policy, readiness, inspection, keys and meter readings. Checkout starts the turnover process.",
        },
        {
          name: "Inspections and housekeeping",
          detail:
            "Touch-friendly inspection checklists with photos, locked completed reports, check-in versus checkout comparison and a cleaning workflow that gates readiness.",
        },
        {
          name: "Payments ledger and expenses",
          detail:
            "Payments, deposits, refunds and reversals in an append-only ledger, with billed, paid and due amounts always shown separately.",
        },
        {
          name: "Operations, maintenance and inventory",
          detail:
            "Recurring checklists, generator and diesel logs, stock movements with low-stock alerts, and maintenance with priorities and valid status transitions.",
        },
        {
          name: "Reports and management oversight",
          detail:
            "Occupancy, revenue, deposits, maintenance and turnover reports, with PDF, Excel and CSV export, plus a management review workflow.",
        },
        {
          name: "Public booking site",
          detail:
            "An opt-in page where guests check availability and send booking requests, with optional online payment.",
        },
      ],
    },
    decisions: {
      title: "Engineering decisions",
      items: [
        {
          name: "Double-booking prevention in three layers",
          detail:
            "A friendly service-level check, row locking to serialise concurrent requests, and a PostgreSQL exclusion constraint on date ranges as the final guarantee.",
        },
        {
          name: "Ledgers instead of mutable balances",
          detail:
            "Payments are append-only at the database level and corrected with reversal entries, so balances are always derived and cannot drift.",
        },
        {
          name: "Server-enforced permissions",
          detail:
            "Owner and manager roles are checked in every service function, not just hidden in the interface. Sensitive guest data is masked for users without access.",
        },
        {
          name: "History is never deleted",
          detail:
            "Records are cancelled, voided or archived instead, with an append-only audit log, so the business keeps a complete operational history.",
        },
      ],
    },
    notBuilt: [],
    value:
      "The owner gets one reliable source of truth for the property: no double bookings, payments that reconcile, and a clear view of which apartments are ready, occupied or need attention.",
    note: "This is a private system built for a client. No guest, financial or operational data is shown.",
  },
  {
    slug: "forex-research",
    name: "AI Forex Trading Research System",
    tagline: "Research-first FX data and strategy evaluation system",
    summary:
      "A research system for analysing currency pairs and testing trading strategies under realistic costs, built so every result can be reproduced and traced to its data. It does not trade.",
    status: { label: "Research · in progress", tone: "research" },
    kind: "Technical research project",
    visual: "forex",
    stack: [
      "Python 3.13",
      "pandas",
      "NumPy",
      "SQLite",
      "pytest",
      "Hypothesis",
      "Ruff",
      "uv",
    ],
    problem:
      "Most trading strategy research is unreliable: it uses unvalidated data, ignores spreads and costs, leaks future information into backtests and reports win rates without context. An AI layer on top of weak data would only make confident-sounding mistakes faster.",
    approach: [
      "The system is built research-first. Trustworthy data comes before strategies, cost-aware backtesting before signals, and validation before any AI. Every quantitative result is produced by versioned, tested Python and stored under a reproducible run ID.",
      "AI has a defined, limited role in the design: extracting and explaining strategies and proposing ideas, never producing or altering numbers, and never bypassing validation.",
    ],
    capabilities: {
      title: "What is implemented",
      items: [
        {
          name: "Historical data foundation",
          detail:
            "Ingestion of minute-level bid and ask data, with each candle traceable to the hash of its raw source file and the ingest run that produced it.",
        },
        {
          name: "Validation without silent fixes",
          detail:
            "Questionable data is flagged and recorded as a quality issue. It is never quietly corrected or dropped.",
        },
        {
          name: "Resampling with completeness metadata",
          detail:
            "Higher timeframes are built only from usable minute bars, and each candle records how many bars it expected, used and excluded.",
        },
        {
          name: "Market calendar and point-in-time access",
          detail:
            "A trading-day calendar that rolls over at 17:00 New York, and a read-only research interface that only exposes data available at a given moment.",
        },
      ],
    },
    decisions: {
      title: "Engineering decisions",
      items: [
        {
          name: "A hard execution boundary",
          detail:
            "The package contains no broker, order or networking code, and a test enforces it. Any future execution is limited to a paper simulator.",
        },
        {
          name: "Deterministic numbers, explanatory AI",
          detail:
            "AI components may explain and propose but have no write access to results, so every figure stays reproducible.",
        },
        {
          name: "Evidence over claims",
          detail:
            "The design prioritises costs, drawdown, sample size and out-of-sample stability over win rate. No return is promised.",
        },
        {
          name: "Decisions recorded as ADRs",
          detail:
            "Storage, timestamps, data quality policy and the execution boundary are documented as architecture decision records.",
        },
      ],
    },
    notBuilt: [
      "The cost-aware backtest engine is in progress.",
      "The AI research assistant and paper-trading simulator are planned milestones.",
      "There is no live trading, broker connection or real-money execution.",
    ],
    value:
      "A demonstration of disciplined data engineering and research design: provenance, validation, reproducibility and a clear boundary on what AI is allowed to do.",
    note: "A research project only. It does not execute trades, manage funds or claim investment returns.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
