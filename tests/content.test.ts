import { describe, expect, it } from "vitest";
import { articles } from "@/content/insights";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { solutions, traceStages } from "@/content/solutions";

const unique = (xs: string[]) => new Set(xs).size === xs.length;

describe("content integrity", () => {
  it("has unique, URL-safe slugs and ids", () => {
    for (const list of [
      projects.map((p) => p.slug),
      articles.map((a) => a.slug),
      services.map((s) => s.id),
      solutions.map((s) => s.id),
    ]) {
      expect(unique(list)).toBe(true);
      for (const slug of list) expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("gives every solution a step for each trace stage", () => {
    for (const s of solutions)
      for (const stage of traceStages) expect(s.trace[stage.id]).toBeTruthy();
  });

  it("labels the trading project as research without live trading", () => {
    const forex = projects.find((p) => p.slug === "forex-research");
    expect(forex?.status.tone).toBe("research");
    expect(forex?.notBuilt.join(" ")).toMatch(/no live trading/i);
  });

  it("does not include placeholder text", () => {
    const text = JSON.stringify({ projects, articles, services, solutions });
    expect(text).not.toMatch(/lorem ipsum|TODO|TBD|example\.com/i);
  });
});
