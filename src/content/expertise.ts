/**
 * Technical expertise. "demonstrated" items are evidenced in the projects on
 * this site; "developing" items are areas of active learning and are labelled
 * as such on the page.
 */
export type SkillGroup = {
  id: string;
  title: string;
  description: string;
  demonstrated: string[];
  developing?: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "ai",
    title: "AI engineering",
    description:
      "Language models used as one component of a system, with grounding, guardrails and cost limits around them.",
    demonstrated: [
      "Large language model integration (OpenAI API)",
      "Prompt engineering",
      "Structured output with JSON Schema",
      "Retrieval-augmented generation with cited sources",
      "Multi-step AI workflows",
      "Model provider abstraction",
      "AI spend limits and usage tracking",
      "Privacy filtering before model calls",
    ],
    developing: [
      "LLM tool calling",
      "Agent orchestration frameworks",
      "Embeddings and vector search",
      "Evaluation pipelines",
    ],
  },
  {
    id: "software",
    title: "Software engineering",
    description:
      "Full-stack web applications built with typed code, tested business rules and server-enforced security.",
    demonstrated: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js (App Router)",
      "Node.js",
      "REST APIs",
      "Python",
      "Tailwind CSS",
      "Zod validation",
    ],
  },
  {
    id: "automation",
    title: "Automation and data",
    description:
      "Turning operational processes into workflows and data pipelines that are explicit, auditable and safe to change.",
    demonstrated: [
      "Workflow and business-rule design",
      "Document generation (PDF, Excel, CSV)",
      "Data ingestion, validation and lineage",
      "pandas and NumPy",
      "Business process analysis",
    ],
    developing: [
      "Third-party workflow platforms",
      "Messaging channel integrations",
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure and tools",
    description:
      "Relational data modelling, automated testing and deployment practices that keep systems reliable after launch.",
    demonstrated: [
      "PostgreSQL",
      "Prisma ORM",
      "SQLite",
      "Git and GitHub",
      "Vitest, Playwright, pytest",
      "Deployment to Vercel",
      "Linux server deployment setup (systemd, Caddy)",
      "Backups and migrations",
    ],
    developing: ["MongoDB", "Container-based deployment"],
  },
];

export const principles = [
  {
    title: "Understand the business before choosing the technology",
    body: "The first conversation is about how your work actually happens, where time is lost and what a better outcome looks like. Technology choices come after that, not before.",
  },
  {
    title: "Build around real operational needs",
    body: "Systems are shaped by the edge cases your team deals with every day: the vague enquiry, the partial payment, the customer who changes their date. That is where most software fails.",
  },
  {
    title: "Reliability, security and maintainability come first",
    body: "Server-enforced permissions, validated inputs, append-only records where history matters, automated tests and honest error states. Impressive demos are easy; dependable systems are the job.",
  },
  {
    title: "Use AI where it creates meaningful value",
    body: "Deterministic rules handle what rules can handle. AI is used for language, ambiguity and judgement on unstructured input, with limits on cost and clear points where a person decides.",
  },
  {
    title: "Design systems that can evolve with the business",
    body: "Clear data models, documented decisions and modular structure mean the system can take on new services, channels and people without being rebuilt.",
  },
];
