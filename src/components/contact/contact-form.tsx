"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Mail } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { buttonClass } from "@/components/ui/button";
import { serviceOptions, type ServiceOption } from "@/content/services";
import { site } from "@/content/site";
import {
  budgetOptions,
  contactSchema,
  referralOptions,
  type ContactData,
  type ContactInput,
  type ContactResponse,
} from "@/lib/contact-schema";

type Outcome =
  | { kind: "idle" }
  | { kind: "sent" }
  | { kind: "error"; message: string; offerEmail: boolean };

const inputClass =
  "mt-2 block w-full rounded-xl border border-line-strong bg-ink-950 px-4 py-3 text-base text-fg placeholder:text-fg-subtle transition-colors focus:border-signal focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-signal aria-[invalid=true]:border-[#ff7a7a]";

function mailtoFor(values: Partial<ContactInput>) {
  const body = [
    `Name: ${values.name ?? ""}`,
    `Company: ${values.company ?? ""}`,
    `Service: ${values.service ?? ""}`,
    `Budget: ${values.budget ?? ""}`,
    "",
    values.message ?? "",
  ].join("\n");
  const subject = `Project enquiry${values.service ? `: ${values.service}` : ""}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function Field({
  id,
  label,
  optional,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-fg">
        {label}
        {optional ? (
          <span className="font-normal text-fg-subtle"> (optional)</span>
        ) : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-fg-subtle">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          className="mt-2 flex items-center gap-1.5 text-sm text-[#ff9b9b]"
        >
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Milliseconds elapsed since `start` (0 returns the current time). */
function msSince(start: number) {
  return Date.now() - start;
}

function describedBy(id: string, error?: unknown, hint?: boolean) {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(
    Boolean,
  );
  return ids.length ? ids.join(" ") : undefined;
}

export function ContactForm() {
  const params = useSearchParams();
  const requested = params.get("service");
  const topic = params.get("topic");
  const initialService = serviceOptions.includes(requested as ServiceOption)
    ? (requested as ServiceOption)
    : undefined;

  const [outcome, setOutcome] = useState<Outcome>({ kind: "idle" });
  const [website, setWebsite] = useState("");
  const startedAt = useRef<number>(0);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = msSince(0);
  }, []);

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      company: "",
      service: initialService,
      message: topic
        ? `The opportunity finder suggested: ${topic.slice(0, 120)}.\n\n`
        : "",
      budget: "",
      referral: "",
    },
  });

  useEffect(() => {
    if (outcome.kind !== "idle") statusRef.current?.focus();
  }, [outcome]);

  async function onSubmit(data: ContactData) {
    setOutcome({ kind: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data,
          website,
          elapsedMs: msSince(startedAt.current),
        }),
      });
      const body = (await res
        .json()
        .catch(() => null)) as ContactResponse | null;

      if (res.ok && body?.status === "sent") {
        setOutcome({ kind: "sent" });
        reset();
        return;
      }
      if (body?.status === "invalid" && body.fieldErrors) {
        for (const [field, messages] of Object.entries(body.fieldErrors)) {
          if (messages?.[0])
            setError(field as keyof ContactInput, { message: messages[0] });
        }
      }
      setOutcome({
        kind: "error",
        message:
          body && "message" in body
            ? body.message
            : "Your enquiry could not be sent.",
        offerEmail: body?.status !== "invalid",
      });
    } catch {
      setOutcome({
        kind: "error",
        message:
          "Your enquiry could not be sent because the connection failed.",
        offerEmail: true,
      });
    }
  }

  function onInvalid(errs: FieldErrors<ContactInput>) {
    const first = (["name", "email", "service", "message"] as const).find(
      (k) => errs[k],
    );
    if (first) setFocus(first);
  }

  if (outcome.kind === "sent") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-ok/30 bg-ok/[0.05] p-8 outline-none sm:p-10"
      >
        <CheckCircle2 className="size-8 text-ok" aria-hidden="true" />
        <h2 className="mt-5 text-2xl font-medium text-fg">Enquiry sent</h2>
        <p className="mt-3 max-w-lg leading-relaxed text-fg-muted">
          Thank you. Your enquiry has been delivered to my inbox and I&apos;ll
          reply to the email address you provided.
        </p>
        <button
          type="button"
          onClick={() => setOutcome({ kind: "idle" })}
          className={buttonClass("secondary", "mt-8")}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => void handleSubmit(onSubmit, onInvalid)(e)}
      noValidate
      className="space-y-6"
      aria-describedby="form-note"
    >
      <p id="form-note" className="text-sm text-fg-subtle">
        Fields marked optional can be left blank. Everything else is required.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className={inputClass}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name", errors.name)}
            {...register("name")}
          />
        </Field>
        <Field id="email" label="Business email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className={inputClass}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email", errors.email)}
            {...register("email")}
          />
        </Field>
      </div>

      <Field
        id="company"
        label="Company or organisation"
        optional
        error={errors.company?.message}
      >
        <input
          id="company"
          type="text"
          autoComplete="organization"
          className={inputClass}
          aria-invalid={errors.company ? true : undefined}
          aria-describedby={describedBy("company", errors.company)}
          {...register("company")}
        />
      </Field>

      <Field
        id="service"
        label="What service are you interested in?"
        error={errors.service?.message}
      >
        <select
          id="service"
          className={inputClass}
          aria-invalid={errors.service ? true : undefined}
          aria-describedby={describedBy("service", errors.service)}
          {...register("service")}
        >
          <option value="">Choose a service</option>
          {serviceOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id="message"
        label="Tell me about your project or business challenge"
        hint="What happens today, what you'd like to change, and any timing that matters."
        error={errors.message?.message}
      >
        <textarea
          id="message"
          rows={6}
          className={`${inputClass} resize-y`}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy("message", errors.message, true)}
          {...register("message")}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id="budget"
          label="Estimated project budget"
          optional
          error={errors.budget?.message}
        >
          <select id="budget" className={inputClass} {...register("budget")}>
            <option value="">Prefer not to say</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id="referral"
          label="How did you hear about me?"
          optional
          error={errors.referral?.message}
        >
          <select
            id="referral"
            className={inputClass}
            {...register("referral")}
          >
            <option value="">Prefer not to say</option>
            {referralOptions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {/* Honeypot for bots. Hidden from people and assistive technology. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {outcome.kind === "error" ? (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="rounded-xl border border-[#ff7a7a]/40 bg-[#ff7a7a]/[0.06] p-5 outline-none"
        >
          <p className="flex items-start gap-2 font-medium text-fg">
            <AlertCircle
              className="mt-0.5 size-5 shrink-0 text-[#ff9b9b]"
              aria-hidden="true"
            />
            {outcome.message}
          </p>
          {outcome.offerEmail ? (
            <p className="mt-3 pl-7 text-sm leading-relaxed text-fg-muted">
              You can send the same details by email instead.{" "}
              <a
                href={mailtoFor(getValues())}
                className="font-medium text-signal-soft underline underline-offset-4"
              >
                Open a pre-filled email to {site.email}
              </a>
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonClass(
            "primary",
            "disabled:cursor-wait disabled:opacity-70",
          )}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            "Send enquiry"
          )}
        </button>
        <a
          href={`mailto:${site.email}`}
          className="inline-flex min-h-11 items-center gap-2 text-sm text-fg-muted hover:text-fg"
        >
          <Mail className="size-4" aria-hidden="true" />
          Or email {site.email}
        </a>
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {isSubmitting ? "Sending your enquiry" : ""}
      </p>
    </form>
  );
}
