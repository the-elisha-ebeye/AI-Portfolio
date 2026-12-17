import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sendMock = vi.fn();
vi.mock("resend", () => ({
  Resend: class {
    emails = { send: sendMock };
  },
}));

const validData = {
  name: "Ada Lovelace",
  email: "ada@example.org",
  company: "Analytical Engines Ltd",
  service: "Business Automation",
  message:
    "We spend hours each week re-typing supplier invoices into our books.",
  budget: "Not sure yet",
  referral: "LinkedIn",
};

let ip = 0;
function post(body: unknown, headers: Record<string, string> = {}) {
  ip += 1;
  return new NextRequest("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      host: "localhost:3000",
      origin: "http://localhost:3000",
      "x-forwarded-for": `10.0.0.${ip}`,
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

async function loadRoute() {
  vi.resetModules();
  return import("@/app/api/contact/route");
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    sendMock.mockReset();
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("CONTACT_FROM_EMAIL", "Site <site@example.net>");
    vi.stubEnv("CONTACT_TO_EMAIL", "inbox@example.net");
  });
  afterEach(() => vi.unstubAllEnvs());

  it("sends a valid enquiry", async () => {
    sendMock.mockResolvedValue({ data: { id: "1" }, error: null });
    const { POST } = await loadRoute();
    const res = await POST(
      post({ data: validData, website: "", elapsedMs: 8000 }),
    );
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: "sent" });
    expect(sendMock).toHaveBeenCalledOnce();
    expect(sendMock.mock.calls[0][0].replyTo).toBe("ada@example.org");
  });

  it("returns 503 and does not claim success when email is not configured", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const { POST } = await loadRoute();
    const res = await POST(
      post({ data: validData, website: "", elapsedMs: 8000 }),
    );
    expect(res.status).toBe(503);
    expect((await res.json()).status).toBe("unavailable");
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("returns 502 when the provider fails", async () => {
    sendMock.mockResolvedValue({
      data: null,
      error: { message: "domain not verified" },
    });
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { POST } = await loadRoute();
    const res = await POST(
      post({ data: validData, website: "", elapsedMs: 8000 }),
    );
    expect(res.status).toBe(502);
  });

  it("rejects invalid fields with field errors", async () => {
    const { POST } = await loadRoute();
    const res = await POST(
      post({
        data: { ...validData, email: "nope" },
        website: "",
        elapsedMs: 8000,
      }),
    );
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.fieldErrors.email).toBeDefined();
  });

  it("rejects honeypot and too-fast submissions without sending", async () => {
    const { POST } = await loadRoute();
    expect(
      (
        await POST(
          post({ data: validData, website: "spam.biz", elapsedMs: 8000 }),
        )
      ).status,
    ).toBe(400);
    expect(
      (await POST(post({ data: validData, website: "", elapsedMs: 200 })))
        .status,
    ).toBe(400);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("rejects cross-origin requests, non-JSON and malformed bodies", async () => {
    const { POST } = await loadRoute();
    expect(
      (await POST(post({}, { origin: "https://evil.example" }))).status,
    ).toBe(403);
    expect(
      (await POST(post("x", { "content-type": "text/plain" }))).status,
    ).toBe(415);
    expect((await POST(post("{not json"))).status).toBe(400);
  });

  it("rate limits repeated requests from one address", async () => {
    const { POST } = await loadRoute();
    const statuses: number[] = [];
    for (let i = 0; i < 10; i++) {
      const res = await POST(
        post(
          { data: {}, website: "", elapsedMs: 8000 },
          { "x-forwarded-for": "192.0.2.1" },
        ),
      );
      statuses.push(res.status);
    }
    expect(statuses.slice(0, 8).every((s) => s === 422)).toBe(true);
    expect(statuses.slice(8)).toEqual([429, 429]);
  });
});
