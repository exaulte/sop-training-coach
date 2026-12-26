import { detectSampleId, parseSop, type ParsedSop } from "@/lib/fallback/parseSop";
import { getSamplePack } from "@/lib/fallback/samplePacks";
import type { ChecklistItem, QuizQuestion, TrainingPack } from "@/lib/types";

function hashSeed(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash || 1;
}

function shuffleWithSeed<T>(items: T[], seed: string): T[] {
  const copy = [...items];
  let state = hashSeed(seed);
  for (let i = copy.length - 1; i > 0; i -= 1) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shorten(text: string, max = 140): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trim()}…`;
}

function isCritical(text: string): boolean {
  return /\b(never|must|immediately|do not|don't|required|prohibited|secret|password|incident)\b/i.test(
    text,
  );
}

function buildChecklist(parsed: ParsedSop): ChecklistItem[] {
  const source = parsed.steps.length > 0 ? parsed.steps : parsed.rules;
  return source.slice(0, 8).map((text, index) => ({
    id: `check-${index + 1}`,
    text,
    priority: isCritical(text) ? "Critical" : "Standard",
    group: parsed.headings[index % Math.max(parsed.headings.length, 1)] || "SOP actions",
  }));
}

function buildQuiz(parsed: ParsedSop): QuizQuestion[] {
  const rules = (parsed.rules.length >= 3 ? parsed.rules : parsed.steps).slice(0, 4);
  const padded =
    rules.length >= 3
      ? rules
      : [
          ...rules,
          `Follow the documented steps in ${parsed.title} before improvising.`,
          `Escalate anything the SOP marks as urgent or out of policy.`,
          `Record what you did so the next person can continue the work.`,
        ].slice(0, 4);

  return padded.slice(0, 4).map((rule, index) => {
    const correct = `Follow the SOP: ${shorten(rule, 110)}`;
    const options = shuffleWithSeed(
      [
        correct,
        "Skip the step to save time and document it later",
        "Ask the other person to decide so you are not responsible",
        "Wait until a manager notices the issue",
      ],
      `${parsed.title}-${index}-${rule}`,
    );

    return {
      id: `quiz-${index + 1}`,
      scenario: `You are handling work covered by "${parsed.title}". A colleague suggests skipping this requirement: "${shorten(rule, 160)}"`,
      question: "What is the correct next action?",
      options,
      correctIndex: options.indexOf(correct),
      explanation: `The SOP states: "${rule}". The safe action is to follow that documented requirement.`,
    };
  });
}

function buildGenericPack(sopText: string): Omit<TrainingPack, "mode"> {
  const parsed = parseSop(sopText);
  const firstRule = parsed.rules[0] || parsed.steps[0] || parsed.chunks[0] || parsed.title;
  const keywordHint = parsed.keywords.slice(0, 4).join(", ") || "the documented steps";

  return {
    title: parsed.title,
    summary: `This practice pack was built from the pasted SOP. Key themes: ${keywordHint}.`,
    quiz: buildQuiz(parsed),
    checklist: buildChecklist(parsed),
    roleplay: {
      title: `${parsed.title} practice`,
      situation: `You are the employee responsible for following "${parsed.title}". A realistic situation comes up, and you need to apply this requirement: ${firstRule}`,
      employeeRole: "Employee following the SOP",
      openingMessage: `I'm your micro-coach for "${parsed.title}". A situation just came up that this SOP covers. Reply as the employee: what do you do first, which policy step matters most, and what will you avoid?`,
    },
  };
}

/** Deterministic demo generator used when no OpenAI key is configured. */
export function generateFallbackTraining(sopText: string, sampleId?: string): TrainingPack {
  const matchedId = sampleId && getSamplePack(sampleId) ? sampleId : detectSampleId(sopText);
  const samplePack = matchedId ? getSamplePack(matchedId) : undefined;

  if (samplePack) {
    return {
      title: samplePack.title,
      summary: samplePack.summary,
      quiz: samplePack.quiz,
      checklist: samplePack.checklist,
      roleplay: samplePack.roleplay,
      mode: "demo",
    };
  }

  return { ...buildGenericPack(sopText), mode: "demo" };
}
