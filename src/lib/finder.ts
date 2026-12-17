import type { ServiceOption } from "@/content/services";

/**
 * Rule-based AI opportunity finder. It runs entirely in the browser and makes
 * no AI calls: answers map to a suggested starting point by fixed rules.
 */

export type Pain = "questions" | "leads" | "admin" | "knowledge" | "marketing";
export type Source = "messages" | "documents" | "systems" | "people";
export type Goal = "speed" | "accuracy" | "sales" | "time";

export type FinderAnswers = { pain: Pain; source: Source; goal: Goal };

export type FinderQuestion<K extends keyof FinderAnswers> = {
  key: K;
  question: string;
  options: { value: FinderAnswers[K]; label: string }[];
};

export const finderQuestions = [
  {
    key: "pain",
    question: "Where does your team lose the most time?",
    options: [
      { value: "questions", label: "Answering the same customer questions" },
      { value: "leads", label: "Handling enquiries and following up leads" },
      { value: "admin", label: "Admin, data entry and paperwork" },
      {
        value: "knowledge",
        label: "Finding information spread across documents",
      },
      { value: "marketing", label: "Planning marketing and writing content" },
    ],
  },
  {
    key: "source",
    question: "How does that work usually arrive?",
    options: [
      { value: "messages", label: "Chat messages and social media" },
      { value: "documents", label: "Emails, PDFs and forms" },
      { value: "systems", label: "Spreadsheets or existing software" },
      { value: "people", label: "It lives in people's heads" },
    ],
  },
  {
    key: "goal",
    question: "What would make the biggest difference?",
    options: [
      { value: "speed", label: "Faster responses to customers" },
      { value: "accuracy", label: "Fewer errors and missed steps" },
      { value: "sales", label: "More enquiries turning into sales" },
      { value: "time", label: "Hours back for the team each week" },
    ],
  },
] as const satisfies readonly [
  FinderQuestion<"pain">,
  FinderQuestion<"source">,
  FinderQuestion<"goal">,
];

export type FinderResult = {
  title: string;
  service: ServiceOption;
  firstProject: string;
  why: string;
  measure: string;
};

const base: Record<Pain, Omit<FinderResult, "why" | "measure">> = {
  questions: {
    title: "An AI support assistant grounded in your own answers",
    service: "AI Customer Support",
    firstProject:
      "Collect your twenty most common questions and their correct answers, then build an assistant that answers them from that material and hands anything else to your team.",
  },
  leads: {
    title: "Automated enquiry capture and follow-up",
    service: "AI Marketing and Sales Systems",
    firstProject:
      "Turn incoming enquiries into structured records automatically, flag missing details, and schedule a follow-up for every open conversation.",
  },
  admin: {
    title: "A workflow that removes manual re-typing",
    service: "Business Automation",
    firstProject:
      "Pick the single most repeated admin task and automate it end to end, with AI reading the incoming text and rules handling everything after.",
  },
  knowledge: {
    title: "A knowledge assistant with cited answers",
    service: "AI Agents",
    firstProject:
      "Index your key documents and give your team an assistant that answers questions with a link to the exact passage it used.",
  },
  marketing: {
    title: "A marketing assistant that drafts from your own data",
    service: "AI Marketing and Sales Systems",
    firstProject:
      "Build a brand profile and connect it to your sales records, so the assistant can propose campaigns and draft posts for your approval.",
  },
};

const sourceNote: Record<Source, string> = {
  messages:
    "Because the work arrives as chat messages, the AI's main job is reading informal language reliably.",
  documents:
    "Because the work arrives as emails and documents, extraction and validation will matter more than conversation.",
  systems:
    "Because the data already sits in spreadsheets or software, integration and clean rules may deliver most of the value, with AI used sparingly.",
  people:
    "Because the knowledge lives in people's heads, the first step is capturing it in writing. The AI can only be as good as that material.",
};

const goalMeasure: Record<Goal, string> = {
  speed:
    "Measure the time from a customer's first message to a useful reply, before and after.",
  accuracy:
    "Measure how often records need correcting, and how many steps get missed each week.",
  sales:
    "Measure how many enquiries receive a follow-up and how many become bookings or sales.",
  time: "Measure the hours spent on the task each week, before and after.",
};

export function recommend(answers: FinderAnswers): FinderResult {
  const result = base[answers.pain];
  // Systems-only data with an admin pain is better served by plain integration.
  const service: ServiceOption =
    answers.pain === "admin" && answers.source === "systems"
      ? "AI Integration and Consulting"
      : result.service;
  return {
    ...result,
    service,
    why: sourceNote[answers.source],
    measure: goalMeasure[answers.goal],
  };
}
