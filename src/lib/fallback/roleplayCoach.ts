import { detectSampleId, parseSop } from "@/lib/fallback/parseSop";
import { getSamplePack } from "@/lib/fallback/samplePacks";
import type { ChatTurn, RoleplayFeedback, RoleplayScenario } from "@/lib/types";

function includesAny(text: string, keywords: string[]): boolean {
  const normalized = text.toLowerCase();
  return keywords.some((keyword) => normalized.includes(keyword.toLowerCase()));
}

function scoreReply(
  message: string,
  expectedSteps: { label: string; keywords: string[] }[],
): { hit: string[]; missed: string[] } {
  const hit: string[] = [];
  const missed: string[] = [];

  for (const step of expectedSteps) {
    if (includesAny(message, step.keywords)) hit.push(step.label);
    else missed.push(step.label);
  }

  return { hit, missed };
}

function genericExpectedSteps(sopText: string): { label: string; keywords: string[] }[] {
  const parsed = parseSop(sopText);
  const rules = (parsed.rules.length > 0 ? parsed.rules : parsed.steps).slice(0, 4);
  return rules.map((rule) => ({
    label: rule,
    keywords: rule
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((word) => word.length > 4)
      .slice(0, 5),
  }));
}

/** Keyword-based coach used in Interactive Demo Mode. */
export function coachFallbackRoleplay(input: {
  sopText: string;
  scenario: RoleplayScenario;
  history: ChatTurn[];
  message: string;
  sampleId?: string;
}): RoleplayFeedback {
  const matchedId =
    input.sampleId && getSamplePack(input.sampleId)
      ? input.sampleId
      : detectSampleId(input.sopText);
  const samplePack = matchedId ? getSamplePack(matchedId) : undefined;
  const expectedSteps = samplePack?.expectedSteps ?? genericExpectedSteps(input.sopText);
  const { hit, missed } = scoreReply(input.message, expectedSteps);
  const turnCount = input.history.filter((turn) => turn.role === "employee").length + 1;

  if (input.message.trim().length < 24) {
    return {
      coachMessage:
        "Give me a fuller employee response. Say what you would do first, which SOP step you are following, and what you would refuse to do.",
      whatWentWell: ["You stayed in the scenario and sent a reply."],
      missedSteps: ["The reply is too short to show the required policy steps."],
      followUp: "Rewrite your response in 2–4 sentences as if a manager were reading the ticket.",
    };
  }

  const whatWentWell =
    hit.length > 0
      ? hit.map((step) => `You covered: ${step}`)
      : ["You responded in role and engaged with the scenario."];

  const missedSteps =
    missed.length > 0
      ? missed.slice(0, 3)
      : ["No major policy step was missing from this reply."];

  const followUp =
    missed.length > 0
      ? `Next, add the missing step: ${missed[0]}`
      : turnCount < 2
        ? "Strong first response. Now add the documentation or handoff you would leave for the next person."
        : "Good. Try a harder follow-up: the other person pressures you to skip the SOP to save time. What do you say?";

  const coachMessage =
    missed.length === 0
      ? `That reply is aligned with "${input.scenario.title}". You hit the core policy steps. ${followUp}`
      : `You handled part of "${input.scenario.title}" well, but the SOP still expects a clearer next action. ${followUp}`;

  return {
    coachMessage,
    whatWentWell,
    missedSteps,
    followUp,
  };
}
