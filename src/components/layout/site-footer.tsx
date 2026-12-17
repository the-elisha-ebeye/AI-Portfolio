import { cacheLife } from "next/cache";
import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { Container } from "@/components/ui/container";
import { services } from "@/content/services";
import { mainNav, site } from "@/content/site";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass = "text-fg-muted transition-colors hover:text-fg";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink-900/60">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-semibold"
            >
              <BrandMark className="size-7 text-signal" />
              {site.name}
            </Link>
            <p className="mt-3 text-fg-muted">{site.role}</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-fg-subtle">
              {site.philosophy}
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="text-sm font-medium text-fg">Pages</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="text-sm font-medium text-fg">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-medium text-fg">Contact</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className={`${linkClass} break-all`}
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-8 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <a href={`mailto:${site.email}`} className="hover:text-fg">
            {site.email}
          </a>
        </div>
      </Container>
    </footer>
  );
}
