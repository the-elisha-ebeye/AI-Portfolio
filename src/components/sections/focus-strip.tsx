import { Container } from "@/components/ui/container";

const focus = [
  "AI Engineering",
  "Intelligent Agents",
  "Workflow Automation",
  "Custom AI Applications",
  "Business Systems",
];

export function FocusStrip() {
  return (
    <div className="border-y border-line bg-ink-900/50">
      <Container>
        <h2 className="sr-only">Areas of focus</h2>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {focus.map((item, i) => (
            <li
              key={item}
              className={`flex min-h-16 items-center gap-3 py-5 text-[0.95rem] text-fg-muted lg:justify-center ${
                i > 0 ? "lg:border-l lg:border-line" : ""
              } ${i === focus.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}
            >
              <span
                aria-hidden="true"
                className="size-1.5 rotate-45 bg-signal"
              />
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
