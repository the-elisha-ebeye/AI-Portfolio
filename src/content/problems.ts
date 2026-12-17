export type ProblemSolution = {
  id: string;
  problem: string;
  symptom: string;
  solution: string;
  how: string;
};

export const problems: ProblemSolution[] = [
  {
    id: "admin",
    problem: "Repetitive administrative work",
    symptom:
      "Skilled people spend hours copying details between emails, spreadsheets and systems instead of doing work only they can do.",
    solution: "Intelligent workflow automation",
    how: "Workflows that read incoming information, apply your rules, update the right records and hand exceptions to a person, so routine steps stop depending on someone remembering them.",
  },
  {
    id: "response",
    problem: "Slow customer response",
    symptom:
      "Enquiries arrive at night, on weekends and across channels. By the time someone replies, the customer has often moved on.",
    solution: "AI customer support assistants",
    how: "Assistants grounded in your own policies, prices and FAQs that answer common questions immediately, collect the details your team needs, and escalate when a human should decide.",
  },
  {
    id: "sales",
    problem: "Missed sales opportunities",
    symptom:
      "Leads go cold because nobody followed up, or because the team can't tell which enquiries are serious until it's too late.",
    solution: "Lead qualification and follow-up",
    how: "Systems that extract requirements from messages, score readiness against criteria you define, and surface the next best step for each open deal with a reason you can check.",
  },
  {
    id: "knowledge",
    problem: "Fragmented business information",
    symptom:
      "Answers live in PDFs, chat threads and a few people's heads. New staff ask the same questions; decisions get made on partial information.",
    solution: "AI-powered knowledge assistants",
    how: "Assistants that search your own documents and answer with citations to the passage they used, so people can verify an answer instead of trusting it blindly.",
  },
  {
    id: "data",
    problem: "Manual data processing",
    symptom:
      "Invoices, forms and reports are re-typed by hand. Errors slip in, and reporting waits until someone has time to compile it.",
    solution: "Document and data workflows",
    how: "Pipelines that extract structured data from documents, validate it against your rules, flag anything uncertain for review, and feed clean records into reporting.",
  },
];
