import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import {
  antiSpamSchema,
  contactSchema,
  MIN_FILL_TIME_MS,
  type ContactResponse,
} from "@/lib/contact-schema";
import { deliverEnquiry } from "@/lib/email";
import { createRateLimiter } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 20_000;
const limiter = createRateLimiter({ limit: 8, windowMs: 10 * 60 * 1000 });

function reply(body: ContactResponse, status: number, headers?: HeadersInit) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

function clientKey(request: NextRequest): string {
  const forwarded = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

function sameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser clients; still validated and rate limited.
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

const requestSchema = z.object({ data: z.unknown() }).and(antiSpamSchema);

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) {
    return reply(
      { status: "invalid", message: "This request came from another site." },
      403,
    );
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return reply({ status: "invalid", message: "Send the form as JSON." }, 415);
  }

  const limit = limiter(clientKey(request));
  if (!limit.allowed) {
    return reply(
      {
        status: "rate-limited",
        message:
          "Too many enquiries from this connection. Try again later or email me directly.",
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return reply(
      { status: "invalid", message: "The message is too long." },
      413,
    );
  }

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return reply(
      { status: "invalid", message: "The form data could not be read." },
      400,
    );
  }

  const envelope = requestSchema.safeParse(json);
  if (!envelope.success) {
    return reply(
      { status: "invalid", message: "The form data could not be read." },
      400,
    );
  }

  if (envelope.data.website || envelope.data.elapsedMs < MIN_FILL_TIME_MS) {
    return reply(
      {
        status: "invalid",
        message:
          "The form was submitted too quickly. Check your details and send it again.",
      },
      400,
    );
  }

  const parsed = contactSchema.safeParse(envelope.data.data);
  if (!parsed.success) {
    return reply(
      {
        status: "invalid",
        message: "Some fields need attention.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      },
      422,
    );
  }

  const result = await deliverEnquiry(parsed.data);

  if (result.status === "sent") return reply({ status: "sent" }, 200);

  if (result.status === "not-configured") {
    return reply(
      {
        status: "unavailable",
        message:
          "Online delivery isn't available right now, so your enquiry was not sent.",
      },
      503,
    );
  }

  // Log the provider's reason only; never the visitor's details.
  console.error("[contact] email delivery failed:", result.reason);
  return reply(
    {
      status: "failed",
      message: "Your enquiry could not be delivered, so it was not sent.",
    },
    502,
  );
}
