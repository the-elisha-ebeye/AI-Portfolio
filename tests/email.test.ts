import { afterEach, describe, expect, it, vi } from "vitest";
import { buildEnquiryEmail, deliverEnquiry } from "@/lib/email";
import type { ContactData } from "@/lib/contact-schema";

const data: ContactData = {
  name: "Eve <script>alert(1)</script>",
  email: "eve@example.com",
  company: "",
  service: "Other",
  message: "Line one\n<b>bold?</b> & more",
  budget: "",
  referral: "",
};

describe("buildEnquiryEmail", () => {
  it("escapes HTML from visitor input", () => {
    const { html } = buildEnquiryEmail(data);
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain("&amp; more");
  });

  it("produces a single-line subject", () => {
    const { subject } = buildEnquiryEmail({ ...data, name: "A\r\nBcc: x@y.z" });
    expect(subject).not.toMatch(/[\r\n]/);
  });

  it("marks optional fields that were left blank", () => {
    expect(buildEnquiryEmail(data).text).toContain("Company: Not provided");
  });
});

describe("deliverEnquiry", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("reports not-configured instead of pretending to send", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect(await deliverEnquiry(data)).toEqual({ status: "not-configured" });
  });
});
