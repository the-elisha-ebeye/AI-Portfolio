export function TagList({
  items,
  label,
}: {
  items: readonly string[];
  label: string;
}) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-line bg-ink-900 px-2.5 py-1 text-[0.8rem] text-fg-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
