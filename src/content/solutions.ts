/**
 * Department solutions shown in the interactive explorer.
 * Each trace is an illustrative example of how such a system could work,
 * not a recording of a live system.
 */
export type TraceStage = "trigger" | "understand" | "decide" | "act" | "review";

export const traceStages: { id: TraceStage; label: string }[] = [
  { id: "trigger", label: "Trigger" },
  { id: "understand", label: "Understand" },
  { id: "decide", label: "Decide" },
  { id: "act", label: "Act" },
  { id: "review", label: "Human review" },
];

export type Solution = {
  id: string;
  department: string;
  challenge: string;
  approach: string;
  benefit: string;
  trace: Record<TraceStage, string>;
};

export const solutions: Solution[] = [
  {
    id: "sales",
    department: "Sales & leads",
    challenge:
      "Enquiries arrive through WhatsApp, Instagram and email with key details missing. Follow-ups depend on memory, and nobody can see which deals are at risk.",
    approach:
      "An assistant reads each message, extracts what the customer needs, flags what's missing, scores readiness against your criteria and schedules the follow-up.",
    benefit:
      "Every enquiry is captured with a next step, and the team spends its time on the conversations most likely to close.",
    trace: {
      trigger:
        "New message: “Hi, do you do birthday setups for 40 guests next month?”",
      understand:
        "Extracted: occasion = birthday, guests = 40, date = next month (not exact).",
      decide:
        "Missing: exact date and venue. Qualification: promising, not ready to quote.",
      act: "Drafts a reply asking for date and venue; creates a follow-up for tomorrow.",
      review:
        "Owner edits the draft and sends it. Nothing goes out unapproved.",
    },
  },
  {
    id: "marketing",
    department: "Marketing operations",
    challenge:
      "Campaigns are planned on instinct. Content takes hours to draft, and nobody connects marketing activity to the enquiries it produced.",
    approach:
      "A planning assistant combines your brand profile, past results and sales records to propose campaigns and draft posts for approval.",
    benefit:
      "Marketing decisions start from evidence in your own records, and drafting time drops while the brand voice stays consistent.",
    trace: {
      trigger: "Owner asks: “What should we post this week?”",
      understand:
        "Reads brand profile, upcoming events and which services had most enquiries.",
      decide: "Proposes three posts tied to the strongest-performing service.",
      act: "Drafts captions in the brand voice with suggested visuals.",
      review:
        "Owner approves, edits or rejects each draft before it is scheduled.",
    },
  },
  {
    id: "support",
    department: "Customer service",
    challenge:
      "The same twenty questions arrive every day, answers vary by who replies, and customers wait hours outside business hours.",
    approach:
      "A support assistant answers from your published policies and pricing, and passes anything sensitive or unusual to staff with the conversation attached.",
    benefit:
      "Common questions get immediate, consistent answers, and staff handle the conversations that actually need them.",
    trace: {
      trigger: "Customer asks at 11 pm: “Can I change my booking date?”",
      understand:
        "Matches the question to the rescheduling policy in the knowledge base.",
      decide:
        "Policy allows changes up to 7 days ahead. This booking qualifies.",
      act: "Explains the policy and collects the preferred new date.",
      review:
        "Request queued for staff to confirm availability in the morning.",
    },
  },
  {
    id: "admin",
    department: "Administration",
    challenge:
      "Staff spend hours on scheduling, reminders, data entry and chasing approvals that follow the same pattern every time.",
    approach:
      "Rule-based automation handles the predictable steps, with AI reading free-text requests and routing them to the right workflow.",
    benefit:
      "Routine administration happens on time without someone remembering it, and staff time moves to higher-value work.",
    trace: {
      trigger: "Email arrives: “Please send me last month's invoice again.”",
      understand:
        "Classified as an invoice request; customer identified from the sender.",
      decide: "Customer verified, one matching invoice found.",
      act: "Prepares the reply with the invoice attached.",
      review:
        "Sent automatically under a rule the owner approved for this request type.",
    },
  },
  {
    id: "operations",
    department: "Operations & reporting",
    challenge:
      "Reports are compiled by hand from several systems, so problems surface weeks after they start.",
    approach:
      "Automated reporting pulls figures from your systems, highlights exceptions against thresholds you set, and summarises them in plain language.",
    benefit:
      "Managers see what needs attention every morning, with figures traced back to the records behind them.",
    trace: {
      trigger: "Scheduled daily at 7:00.",
      understand:
        "Collects bookings, payments and open tasks from connected systems.",
      decide:
        "Two payments overdue past threshold; one task blocking tomorrow's work.",
      act: "Builds the daily summary with links to each record.",
      review: "Manager reads the summary and assigns the overdue items.",
    },
  },
  {
    id: "knowledge",
    department: "Knowledge management",
    challenge:
      "Policies, procedures and expertise are scattered across documents and people. Finding the right answer takes too long.",
    approach:
      "A knowledge assistant indexes your documents and answers questions with citations to the exact passage used.",
    benefit:
      "Staff find accurate answers in seconds and can verify every answer against its source.",
    trace: {
      trigger:
        "Staff member asks: “What's our refund policy for cancelled events?”",
      understand:
        "Searches indexed policy documents for cancellation and refund terms.",
      decide: "Two relevant passages found in the 2026 terms document.",
      act: "Answers in plain language and cites both passages.",
      review:
        "If no source supports an answer, it says so rather than guessing.",
    },
  },
  {
    id: "data",
    department: "Data processing",
    challenge:
      "Invoices, forms and statements are typed in by hand. It is slow, error-prone and delays everything that depends on the data.",
    approach:
      "A document pipeline extracts structured fields, validates them against your rules, and sends low-confidence items to a review queue.",
    benefit:
      "Clean data arrives faster, and people review only the items the system is unsure about.",
    trace: {
      trigger: "Supplier invoice PDF uploaded.",
      understand:
        "Extracts supplier, date, line items and total into a structured record.",
      decide: "Totals reconcile; supplier matches an approved vendor.",
      act: "Creates the expense record and links the original file.",
      review: "Mismatched totals or new suppliers go to a person instead.",
    },
  },
];
