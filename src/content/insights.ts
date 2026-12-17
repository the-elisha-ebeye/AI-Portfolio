/**
 * Insights articles. To add an article, append an entry to `articles`.
 * Body content is a list of typed blocks rendered by <ArticleBody />.
 * No publication dates are shown until real publication dates exist.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Article = {
  slug: string;
  title: string;
  description: string;
  topic: "AI agents" | "Automation" | "Customer support" | "Strategy";
  body: Block[];
};

export const articles: Article[] = [
  {
    slug: "what-ai-agents-can-actually-do-for-businesses",
    title: "What AI Agents Can Actually Do for Businesses",
    description:
      "A practical look past the hype: what an AI agent is, the work it handles well today, where it still needs a person, and how to tell a useful agent from a demo.",
    topic: "AI agents",
    body: [
      {
        type: "p",
        text: "“AI agent” has become one of the most stretched terms in technology. Depending on who is selling, it means anything from a chatbot with a new name to software that supposedly runs a department on its own. Neither description helps a business owner decide whether an agent is worth building.",
      },
      {
        type: "p",
        text: "A more useful definition: an AI agent is software that uses a language model to interpret a request, decide which of a defined set of actions to take, carry those actions out through your systems, and report what it did. The important words are defined set. A good agent works inside boundaries you design.",
      },
      { type: "h2", text: "Where agents are genuinely useful today" },
      {
        type: "p",
        text: "Agents earn their place where work involves understanding messy, unstructured input and then following a fairly predictable process. Typical examples:",
      },
      {
        type: "ul",
        items: [
          "Reading an enquiry written in everyday language and turning it into a structured record with the details your team needs.",
          "Answering customer questions from your own policies and price lists, and asking follow-up questions when information is missing.",
          "Routing requests to the right person or workflow based on what the message actually says, not keywords.",
          "Summarising long threads, documents or records into what someone needs to know before acting.",
          "Drafting replies, quotes or posts for a person to approve.",
        ],
      },
      { type: "h2", text: "Where a person should stay in the loop" },
      {
        type: "p",
        text: "Language models are fluent, which makes their mistakes convincing. They can misread a date, assume a price, or answer confidently when the honest answer is “I don't know”. That doesn't make them unusable. It means the system around the model has to be designed for it.",
      },
      {
        type: "ul",
        items: [
          "Anything involving money, commitments or legal terms should be prepared by the agent and confirmed by a person.",
          "Facts like prices and availability should come from your records, never from the model's imagination.",
          "When the agent is unsure, it should say so and escalate, rather than guess.",
        ],
      },
      {
        type: "quote",
        text: "The question is rarely “can AI do this task?” It is “which parts of this task can AI do reliably, and what happens when it gets one wrong?”",
      },
      { type: "h2", text: "How to tell a useful agent from a demo" },
      {
        type: "p",
        text: "Demos show the happy path. Real customers write vague messages, change their minds and ask things nobody anticipated. Before trusting an agent with real work, ask:",
      },
      {
        type: "ul",
        items: [
          "Is it grounded in your actual data, or answering from general knowledge?",
          "What actions can it take, and which require approval?",
          "What does it do when information is missing or contradictory?",
          "Is customer data protected before it reaches the AI provider?",
          "Is there a limit on what it can spend, and can you see what it did and why?",
        ],
      },
      {
        type: "p",
        text: "An agent that passes those questions is not magic. It is a well-engineered system that happens to understand language, and that is exactly what makes it valuable.",
      },
    ],
  },
  {
    slug: "five-business-processes-worth-automating-with-ai",
    title: "Five Business Processes Worth Automating With AI",
    description:
      "Not every process benefits from AI. These five usually do, because they combine unstructured input with repetitive handling, and here is what good automation looks like for each.",
    topic: "Automation",
    body: [
      {
        type: "p",
        text: "The best candidates for AI automation share two traits. The input is unstructured, such as emails, messages or documents written by people. And the handling afterwards is repetitive and rule-based. AI handles the first part; conventional automation handles the second. Here are five processes where that combination appears in almost every business.",
      },
      { type: "h2", text: "1. Enquiry intake and qualification" },
      {
        type: "p",
        text: "Customers describe what they need in their own words, across several channels. Someone has to read each message, work out what is being asked, check what is missing and decide what happens next. An AI step can extract the details into a structured record and flag gaps, while your rules decide whether the lead is ready for a quote or needs a follow-up question.",
      },
      { type: "h2", text: "2. Customer questions with known answers" },
      {
        type: "p",
        text: "Opening hours, pricing, policies, delivery times, how to rebook. If your team answers the same questions every day, an assistant grounded in your documentation can answer them consistently at any hour and hand the unusual ones to staff with the full conversation attached.",
      },
      { type: "h2", text: "3. Follow-ups and reminders" },
      {
        type: "p",
        text: "Many sales are lost not to competitors but to silence. A system that knows the state of every open deal can schedule follow-ups, draft the message based on where the conversation stopped, and surface the deals at risk each morning. The decision to send stays with a person; the remembering does not.",
      },
      { type: "h2", text: "4. Document data extraction" },
      {
        type: "p",
        text: "Invoices, application forms, receipts and statements are often re-typed by hand. AI can extract the fields, and validation rules can check them, for example that totals add up and suppliers are recognised. Only the items that fail validation need a person's attention.",
      },
      { type: "h2", text: "5. Internal reporting and summaries" },
      {
        type: "p",
        text: "Reports compiled manually arrive late and are read even later. Automated reporting can gather figures from your systems, compare them against thresholds and write a short plain-language summary of what needs attention, with every number linked to the record behind it.",
      },
      { type: "h2", text: "What these have in common" },
      {
        type: "ul",
        items: [
          "The AI does the reading and drafting, not the deciding on money or commitments.",
          "Rules, not the model, enforce your business policies.",
          "Uncertain cases go to a person instead of being guessed.",
          "Every automated action is logged so it can be checked.",
        ],
      },
      {
        type: "p",
        text: "If one of these processes is consuming hours every week in your business, it is probably the right place to start. Starting small with one process, measured properly, teaches more than an ambitious plan to automate everything at once.",
      },
    ],
  },
  {
    slug: "ai-automation-vs-traditional-automation",
    title: "AI Automation vs Traditional Automation",
    description:
      "Traditional automation follows rules; AI automation interprets. Understanding the difference helps you choose the right tool and avoid paying for AI where a simple rule would do.",
    topic: "Automation",
    body: [
      {
        type: "p",
        text: "Businesses have automated work for decades: scheduled reports, form-to-spreadsheet integrations, approval workflows, email rules. AI hasn't replaced any of that. It has extended automation into work that used to be impossible to automate because it needed someone to read and interpret.",
      },
      { type: "h2", text: "Traditional automation: precise and predictable" },
      {
        type: "p",
        text: "Traditional automation follows explicit rules. If a form is submitted, create a record. If an invoice is 30 days overdue, send a reminder. It is fast, cheap, predictable and easy to audit. Its limitation is that the input has to be structured. It cannot read “hi, can we push Saturday's booking to the week after?” and know what to do.",
      },
      { type: "h2", text: "AI automation: flexible interpretation" },
      {
        type: "p",
        text: "Language models can interpret unstructured input: free-text messages, documents, conversations. That makes it possible to automate the reading, classifying, extracting and drafting steps that previously needed a person. The trade-off is that interpretation can be wrong, costs money per request, and is less predictable than a rule.",
      },
      { type: "h2", text: "The strongest systems combine both" },
      {
        type: "p",
        text: "In practice, the most reliable design uses AI only at the edges where language comes in, and conventional logic for everything after. The AI turns a message into structured data; rules then decide what happens to that data.",
      },
      {
        type: "ul",
        items: [
          "Use rules for prices, policies, permissions, calculations and anything that must be exactly right every time.",
          "Use AI for understanding language, summarising, classifying intent and drafting text.",
          "Validate AI output before acting on it, and send low-confidence cases to a person.",
        ],
      },
      {
        type: "quote",
        text: "If a rule can do it, use a rule. Reach for AI when the input is language and the alternative is a person reading it.",
      },
      { type: "h2", text: "A quick way to decide" },
      {
        type: "p",
        text: "Ask whether you could write the process down as an exact checklist that never needs judgement. If yes, traditional automation is cheaper and more reliable. If a step starts with “read the message and work out…”, that step is a candidate for AI, and everything around it should probably stay as rules.",
      },
    ],
  },
  {
    slug: "building-an-ai-powered-customer-support-system",
    title: "Building an AI-Powered Customer Support System",
    description:
      "What goes into a support assistant customers can trust: grounded knowledge, clear escalation, privacy, cost control and an honest way of saying “I don't know”.",
    topic: "Customer support",
    body: [
      {
        type: "p",
        text: "Adding a chatbot to a website takes an afternoon. Building a support system that customers can rely on, and that doesn't create new problems for your team, takes deliberate engineering. These are the parts that matter most.",
      },
      { type: "h2", text: "1. Ground it in your own knowledge" },
      {
        type: "p",
        text: "The assistant should answer from your policies, prices and FAQs, not from the model's general knowledge. That usually means indexing your documentation and retrieving the relevant passages for each question. Good systems can show which source an answer came from, which makes errors easy to find and fix.",
      },
      { type: "h2", text: "2. Design the hand-off before the conversation" },
      {
        type: "p",
        text: "Decide in advance which situations go to a person: complaints, refunds, anything involving payment, and anything the assistant can't answer from its sources. When a hand-off happens, staff should receive the full conversation and the details already collected, so the customer never has to repeat themselves.",
      },
      { type: "h2", text: "3. Make “I don't know” an acceptable answer" },
      {
        type: "p",
        text: "The most damaging support failure is a confident wrong answer. Instruct and test the assistant to say when it cannot find an answer, and to offer the next best step, such as contacting a person, rather than improvising a policy.",
      },
      { type: "h2", text: "4. Protect customer data" },
      {
        type: "p",
        text: "Send the AI provider only what it needs. Personal details such as names, phone numbers and emails can often be removed before the request and restored afterwards. Check where data is processed and whether the provider retains it.",
      },
      { type: "h2", text: "5. Control cost and measure quality" },
      {
        type: "ul",
        items: [
          "Set a spending limit enforced in code, not just a billing alert.",
          "Answer common questions with cached or rule-based responses where possible.",
          "Review a sample of conversations regularly and track hand-off rates and unanswered questions.",
          "Use what you learn to improve the documentation the assistant relies on.",
        ],
      },
      {
        type: "p",
        text: "A support assistant built this way doesn't replace your support team. It takes the repetitive questions off their plate, answers customers immediately at any hour, and gives your team better context for the conversations that need them.",
      },
    ],
  },
  {
    slug: "how-businesses-can-identify-opportunities-for-ai",
    title: "How Businesses Can Identify Opportunities for AI",
    description:
      "A simple method for finding where AI would make a measurable difference in your business, before spending anything on technology.",
    topic: "Strategy",
    body: [
      {
        type: "p",
        text: "Most businesses approach AI backwards: they start with a tool and look for somewhere to use it. The better starting point is the work itself. Here is a method you can apply in an afternoon with your team.",
      },
      { type: "h2", text: "Step 1: List where time goes" },
      {
        type: "p",
        text: "Ask each person to list the tasks they repeat every week and roughly how long each takes. Don't filter yet. The goal is an honest picture of where hours actually go, including the unglamorous work.",
      },
      { type: "h2", text: "Step 2: Mark the language-heavy tasks" },
      {
        type: "p",
        text: "For each task, ask whether it involves reading or writing unstructured text: messages, emails, documents, notes. Those are where AI adds something conventional automation cannot. Tasks that are purely structured, such as moving data between two systems, may only need traditional automation.",
      },
      { type: "h2", text: "Step 3: Weigh value against risk" },
      {
        type: "ul",
        items: [
          "Value: hours saved, faster response to customers, fewer errors, revenue no longer lost to slow follow-up.",
          "Risk: what happens if the AI gets it wrong? Drafting a reply for review is low risk; issuing a refund is not.",
          "Data readiness: does the information the AI needs exist somewhere it can be accessed?",
        ],
      },
      {
        type: "p",
        text: "The best first projects are high in value, low in risk and built on data you already have.",
      },
      { type: "h2", text: "Step 4: Start narrow and measure" },
      {
        type: "p",
        text: "Pick one process. Measure how it performs today in time, response speed and error rate, then build the smallest version that could improve it, with a person reviewing the output. If it works, expand its scope or automate more of the review. If it doesn't, you have learned cheaply.",
      },
      {
        type: "quote",
        text: "A good AI opportunity is a specific, measurable problem. “Use AI in marketing” is not an opportunity; “reply to every Instagram enquiry within ten minutes” is.",
      },
      { type: "h2", text: "Common signs of a strong opportunity" },
      {
        type: "ul",
        items: [
          "Customers wait for answers that already exist in your documents.",
          "Staff copy information from messages into systems by hand.",
          "Leads go cold because follow-up depends on memory.",
          "Reports arrive too late to change decisions.",
          "Expertise sits with one or two people and everyone else asks them.",
        ],
      },
      {
        type: "p",
        text: "If several of these sound familiar, there is almost certainly a worthwhile place to start, and it is usually smaller and more specific than expected.",
      },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function readingMinutes(article: Article): number {
  const words = article.body
    .map((b) => (b.type === "ul" ? b.items.join(" ") : b.text))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
