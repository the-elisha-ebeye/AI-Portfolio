import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ArticleCard } from "@/components/sections/article-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  articles,
  getArticle,
  readingMinutes,
  type Block,
} from "@/content/insights";
import { site, siteUrl } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/insights/${article.slug}`,
    type: "article",
  });
}

function ArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "h2":
      return <h2>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "quote":
      return <blockquote>{block.text}</blockquote>;
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
  }
}

export default async function ArticlePage({
  params,
}: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <article>
        <Container className="pt-10 pb-16 sm:pt-14">
          <div className="mx-auto max-w-[44rem]">
            <Link
              href="/insights"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-fg-muted hover:text-fg"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All insights
            </Link>
            <p className="mt-8 text-sm text-fg-subtle">
              {article.topic}
              <span aria-hidden="true" className="mx-2">
                /
              </span>
              {readingMinutes(article)} min read
            </p>
            <h1 className="mt-4 text-headline font-semibold text-fg">
              {article.title}
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-fg-muted">
              {article.description}
            </p>
            <p className="mt-8 border-y border-line py-4 text-sm text-fg-muted">
              By{" "}
              <Link href="/about" className="text-fg hover:text-signal-soft">
                {site.name}
              </Link>
              , {site.role}
            </p>
            <div className="prose-article mt-10">
              {article.body.map((block, i) => (
                <ArticleBlock key={i} block={block} />
              ))}
            </div>
            <aside className="mt-16 rounded-2xl border border-line bg-ink-900/60 p-7 sm:p-8">
              <h2 className="font-display text-xl font-medium text-fg">
                Thinking about this for your business?
              </h2>
              <p className="mt-3 leading-relaxed text-fg-muted">
                Tell me what you&apos;re working on and I&apos;ll give you an
                honest view of whether and how AI could help.
              </p>
              <ButtonLink href="/contact" className="mt-6">
                Start a Conversation
              </ButtonLink>
            </aside>
          </div>
        </Container>
      </article>
      <section
        aria-labelledby="related-h"
        className="border-t border-line py-16 sm:py-20"
      >
        <Container>
          <h2 id="related-h" className="text-2xl font-semibold text-fg">
            More insights
          </h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {related.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          url: `${siteUrl()}/insights/${article.slug}`,
          author: { "@type": "Person", name: site.name, url: siteUrl() },
          publisher: { "@type": "Person", name: site.name },
        }}
      />
    </>
  );
}
