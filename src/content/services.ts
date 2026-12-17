export type ServiceIcon =
  "bot" | "workflow" | "headset" | "trending" | "app" | "plug";

export type Service = {
  id: string;
  title: string;
  icon: ServiceIcon;
  summary: string;
  involves: string;
  addresses: string[];
  deliverables: string[];
  suitedFor: string;
};

export const services: Service[] = [
  {
    id: "ai-agents",
    title: "AI Agents & Intelligent Assistants",
    icon: "bot",
    summary:
      "Assistants that understand requests in natural language, reason over your business context and take defined actions.",
    involves:
      "Mapping the decisions the agent may make on its own and the ones it must hand to a person, grounding it in your data, then building the conversation logic, actions and guardrails around a language model.",
    addresses: [
      "Teams answering the same questions all day",
      "Requests that need context from several systems",
      "Work that stalls waiting for the right person",
    ],
    deliverables: [
      "A working agent connected to your data and tools",
      "Clear rules for escalation and human approval",
      "Usage, cost and quality monitoring",
    ],
    suitedFor:
      "Service businesses, operations teams and founders whose staff spend much of the day handling routine requests.",
  },
  {
    id: "business-automation",
    title: "Business Process Automation",
    icon: "workflow",
    summary:
      "End-to-end workflows that move information between your tools and apply your rules without manual hand-offs.",
    involves:
      "Documenting how the process works today, finding where time is lost, then automating the predictable steps and using AI only where judgement on unstructured input is needed.",
    addresses: [
      "Copying data between systems",
      "Approvals and reminders that rely on memory",
      "Errors from repetitive manual entry",
    ],
    deliverables: [
      "Automated workflows with logging and alerts",
      "Integrations with your existing tools",
      "Documentation your team can maintain",
    ],
    suitedFor:
      "Growing businesses where administration has started to limit how much work the team can take on.",
  },
  {
    id: "customer-support",
    title: "AI Customer Support Systems",
    icon: "headset",
    summary:
      "Support assistants that answer from your real policies and know when a conversation belongs with a person.",
    involves:
      "Building a knowledge base from your existing material, designing the hand-off to staff, and testing answers against real customer questions before anything goes live.",
    addresses: [
      "Slow replies outside business hours",
      "Inconsistent answers across staff",
      "Support teams overloaded with simple questions",
    ],
    deliverables: [
      "A grounded support assistant for your channel",
      "Escalation flow with full conversation context",
      "A review process for answer quality",
    ],
    suitedFor:
      "Businesses with a steady volume of repeated customer questions across web chat, email or messaging.",
  },
  {
    id: "marketing-sales",
    title: "AI Marketing & Sales Intelligence",
    icon: "trending",
    summary:
      "Systems that qualify leads, recommend next steps and help plan campaigns from what your own records show.",
    involves:
      "Connecting enquiries, quotes and outcomes into one pipeline, then adding AI to read unstructured messages, explain where deals stall and draft marketing material for human approval.",
    addresses: [
      "Leads lost to slow or forgotten follow-up",
      "No clear view of where sales are lost",
      "Marketing decisions made without evidence",
    ],
    deliverables: [
      "Lead capture and qualification workflows",
      "Pipeline views with suggested next steps",
      "Content and campaign drafting tools",
    ],
    suitedFor:
      "Service businesses and small sales teams that win work through conversations, quotes and follow-ups.",
  },
  {
    id: "custom-ai-apps",
    title: "Custom AI Application Development",
    icon: "app",
    summary:
      "Full-stack web applications with AI built in where it helps, engineered for real operational use.",
    involves:
      "Designing the data model and workflows first, then building a secure, tested application with AI features that are measurable, limited in cost and safe to rely on.",
    addresses: [
      "Off-the-shelf software that doesn't fit how you work",
      "Spreadsheets that have outgrown themselves",
      "Ideas that need a working product, not a demo",
    ],
    deliverables: [
      "A production web application",
      "Automated tests and deployment setup",
      "Handover documentation",
    ],
    suitedFor:
      "Founders validating a product and businesses that need software shaped around their operations.",
  },
  {
    id: "integration-consulting",
    title: "AI Integration & Consulting",
    icon: "plug",
    summary:
      "Practical advice on where AI fits in your business, and help adding it to the systems you already use.",
    involves:
      "Reviewing your processes and data, identifying the opportunities worth pursuing, and integrating AI APIs into existing products with attention to privacy, cost and reliability.",
    addresses: [
      "Uncertainty about where AI would actually help",
      "Prototypes that never reach production",
      "Concerns about data privacy and AI costs",
    ],
    deliverables: [
      "A prioritised list of AI opportunities",
      "Technical recommendations and estimates",
      "Integration into your existing stack",
    ],
    suitedFor:
      "Leadership teams exploring AI and product teams adding AI features to an existing application.",
  },
];

export const serviceOptions = [
  "AI Agents",
  "Business Automation",
  "AI Customer Support",
  "AI Marketing and Sales Systems",
  "Custom AI Applications",
  "AI Integration and Consulting",
  "Other",
] as const;

export type ServiceOption = (typeof serviceOptions)[number];
