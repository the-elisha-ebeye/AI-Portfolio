import Link from "next/link";
import { readingMinutes, type Article } from "@/content/insights";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-ink-900/50 p-7 transition-colors duration-300 hover:border-line-strong hover:bg-ink-900">
      <p className="text-sm text-fg-subtle">
        {article.topic}
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        {readingMinutes(article)} min read
      </p>
      <h3 className="mt-4 text-xl leading-snug font-medium text-fg">
        <Link
          href={`/insights/${article.slug}`}
          className="after:absolute after:inset-0 after:rounded-2xl"
        >
          {article.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 leading-relaxed text-fg-muted">
        {article.description}
      </p>
      <span className="mt-6 text-sm font-medium text-signal-soft">
        Read article
      </span>
    </article>
  );
}
