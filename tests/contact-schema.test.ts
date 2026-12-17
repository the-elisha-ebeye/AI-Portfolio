import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "",
  service: "AI Agents",
  message:
    "We want to automate our enquiry handling across WhatsApp and email.",
  budget: "",
  referral: "",
};

describe("contactSchema", () => {
  it("accepts a valid enquiry", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("trims whitespace and strips control characters", () => {
    const r = contactSchema.parse({ ...valid, name: "  Ada\u0007 Lovelace  " });
    expect(r.name).toBe("Ada Lovelace");
  });

  it("keeps newlines in the message", () => {
    const r = contactSchema.parse({
      ...valid,
      message: `${valid.message}\nSecond line.`,
    });
    expect(r.message).toContain("\n");
  });

  it.each([
    ["missing name", { name: "" }],
    ["invalid email", { email: "not-an-email" }],
    ["unknown service", { service: "Hacking" }],
    ["empty service", { service: "" }],
    ["short message", { message: "Too short" }],
    ["oversized message", { message: "x".repeat(5001) }],
    ["unknown budget", { budget: "A million" }],
  ])("rejects %s", (_label, patch) => {
    expect(contactSchema.safeParse({ ...valid, ...patch }).success).toBe(false);
  });

  it("treats a whitespace-only message as empty", () => {
    expect(
      contactSchema.safeParse({ ...valid, message: " ".repeat(40) }).success,
    ).toBe(false);
  });

  it("uses a specific message for each empty required field", () => {
    const r = contactSchema.safeParse({
      ...valid,
      name: "",
      email: "",
      message: "",
    });
    expect(r.success).toBe(false);
    const messages = r.error!.issues.map((i) => i.message);
    expect(messages).toContain("Enter your name.");
    expect(messages).toContain("Enter your email address.");
    expect(messages).toContain(
      "Tell me a little about your project or challenge.",
    );
  });
});
