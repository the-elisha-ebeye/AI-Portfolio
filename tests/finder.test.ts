import { describe, expect, it } from "vitest";
import { serviceOptions } from "@/content/services";
import { finderQuestions, recommend, type FinderAnswers } from "@/lib/finder";

describe("recommend", () => {
  const all: FinderAnswers[] = [];
  for (const p of finderQuestions[0].options)
    for (const s of finderQuestions[1].options)
      for (const g of finderQuestions[2].options)
        all.push({ pain: p.value, source: s.value, goal: g.value });

  it("returns a complete recommendation for every combination of answers", () => {
    expect(all.length).toBe(5 * 4 * 4);
    for (const answers of all) {
      const r = recommend(answers);
      expect(r.title).toBeTruthy();
      expect(r.firstProject).toBeTruthy();
      expect(r.why).toBeTruthy();
      expect(r.measure).toBeTruthy();
      expect(serviceOptions).toContain(r.service);
    }
  });

  it("suggests integration rather than AI for admin work already in systems", () => {
    expect(
      recommend({ pain: "admin", source: "systems", goal: "time" }).service,
    ).toBe("AI Integration and Consulting");
  });

  it("maps customer questions to AI customer support", () => {
    expect(
      recommend({ pain: "questions", source: "messages", goal: "speed" })
        .service,
    ).toBe("AI Customer Support");
  });
});
