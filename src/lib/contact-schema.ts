import { z } from "zod";
import { serviceOptions } from "@/content/services";

export const budgetOptions = [
  "Not sure yet",
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
] as const;

export const referralOptions = [
  "LinkedIn",
  "GitHub",
  "Search engine",
  "Referral from someone",
  "Other",
] as const;

/** Removes control characters (keeps newlines and tabs) and trims. */
function clean(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

const text = (min: number, max: number, emptyMessage: string) =>
  z
    .string()
    .transform(clean)
    .pipe(
      z
        .string()
        .min(1, emptyMessage)
        .min(min, `Please write at least ${min} characters.`)
        .max(max, `Keep this under ${max} characters.`),
    );

const optionalText = (max: number) =>
  z
    .string()
    .transform(clean)
    .pipe(z.string().max(max, `Keep this under ${max} characters.`))
    .optional()
    .or(z.literal(""));

const optionalEnum = <T extends readonly [string, ...string[]]>(values: T) =>
  z.union([z.enum(values), z.literal("")]).optional();

/** Fields the visitor fills in. Shared by the client form and the API route. */
export const contactSchema = z.object({
  name: text(2, 100, "Enter your name."),
  email: z
    .string()
    .transform(clean)
    .pipe(
      z
        .string()
        .min(1, "Enter your email address.")
        .pipe(
          z
            .email("Enter a valid email address, like name@company.com.")
            .max(200),
        ),
    ),
  company: optionalText(150),
  service: z.enum(serviceOptions, {
    error: "Choose the service you're interested in.",
  }),
  message: text(20, 5000, "Tell me a little about your project or challenge."),
  budget: optionalEnum(budgetOptions),
  referral: optionalEnum(referralOptions),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

/** Spam-protection fields sent alongside the form, checked only on the server. */
export const antiSpamSchema = z.object({
  /** Honeypot: hidden from people, often filled by bots. Must be empty. */
  website: z.string().max(0).optional().or(z.literal("")),
  /** Milliseconds since the form was rendered. */
  elapsedMs: z.number().int().nonnegative(),
});

export const MIN_FILL_TIME_MS = 3000;

/** JSON body returned by POST /api/contact. */
export type ContactResponse =
  | { status: "sent" }
  | {
      status: "invalid";
      message: string;
      fieldErrors?: Record<string, string[]>;
    }
  | { status: "rate-limited"; message: string }
  | { status: "unavailable"; message: string }
  | { status: "failed"; message: string };
