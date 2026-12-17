import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/contact-form";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/ui/container";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact: Discuss an AI Project",
  description:
    "Tell Elisha Ebeye about your project or business challenge. Enquiries about AI agents, automation, AI customer support and custom AI applications are welcome.",
  path: "/contact",
});

const channels = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "in/the-elisha-ebeye",
    href: site.linkedin,
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: "GitHub",
    value: "the-elisha-ebeye",
    href: site.github,
    icon: GithubIcon,
    external: true,
  },
];

function FormFallback() {
  return (
    <div
      className="h-[46rem] animate-pulse rounded-2xl bg-ink-900/60"
      aria-hidden="true"
    />
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Let's talk about your project."
        intro={
          <p>
            Describe the problem you&apos;re trying to solve. You don&apos;t
            need a technical specification; a clear picture of how things work
            today is the best starting point.
          </p>
        }
      />
      <Container className="grid gap-14 py-16 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <section aria-labelledby="form-h">
          <h2 id="form-h" className="sr-only">
            Project enquiry form
          </h2>
          <Suspense fallback={<FormFallback />}>
            <ContactForm />
          </Suspense>
        </section>
        <aside className="space-y-10 lg:pt-1">
          <div>
            <h2 className="font-display text-xl font-medium text-fg">
              Prefer to reach out directly?
            </h2>
            <ul className="mt-6 space-y-3">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex min-h-16 items-center gap-4 rounded-xl border border-line bg-ink-900/60 px-4 py-3 transition-colors hover:border-signal/50"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line-strong text-signal">
                      <c.icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-fg-subtle">
                        {c.label}
                      </span>
                      <span className="block truncate text-fg">{c.value}</span>
                    </span>
                    {c.external ? (
                      <>
                        <ArrowUpRight
                          className="size-4 text-fg-subtle group-hover:text-fg"
                          aria-hidden="true"
                        />
                        <span className="sr-only">(opens in a new tab)</span>
                      </>
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-ink-900/40 p-6">
            <h2 className="font-display text-lg font-medium text-fg">
              What happens next
            </h2>
            <ol className="mt-4 space-y-3 text-fg-muted">
              <li className="flex gap-3">
                <span className="font-display text-signal tabular-nums">1</span>
                I read your enquiry and reply by email.
              </li>
              <li className="flex gap-3">
                <span className="font-display text-signal tabular-nums">2</span>
                If it&apos;s a good fit, we arrange a call to understand the
                problem properly.
              </li>
              <li className="flex gap-3">
                <span className="font-display text-signal tabular-nums">3</span>
                You receive an honest recommendation, including when AI
                isn&apos;t the right answer.
              </li>
            </ol>
          </div>
          <p className="text-sm leading-relaxed text-fg-subtle">
            Your details are used only to reply to your enquiry and are never
            shared.
          </p>
        </aside>
      </Container>
    </>
  );
}
