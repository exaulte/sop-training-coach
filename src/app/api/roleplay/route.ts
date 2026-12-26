import { coachFallbackRoleplay } from "@/lib/fallback/roleplayCoach";
import { completeJson } from "@/lib/llm/openai";
import { buildRoleplayUserPrompt, ROLEPLAY_SYSTEM_PROMPT } from "@/lib/llm/prompts";
import { getRuntimeMode } from "@/lib/mode";
import type { ChatTurn, RoleplayResponse, RoleplayScenario } from "@/lib/types";
import { isRoleplayFeedback, readSopText } from "@/lib/validate";

function isScenario(value: unknown): value is RoleplayScenario {
  if (!value || typeof value !== "object") return false;
  const scenario = value as RoleplayScenario;
  return (
    typeof scenario.title === "string" &&
    typeof scenario.situation === "string" &&
    typeof scenario.employeeRole === "string" &&
    typeof scenario.openingMessage === "string"
  );
}

function isHistory(value: unknown): value is ChatTurn[] {
  return (
    Array.isArray(value) &&
    value.every(
      (turn) =>
        turn &&
        typeof turn === "object" &&
        (turn.role === "coach" || turn.role === "employee") &&
        typeof turn.content === "string",
    )
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be JSON." }, { status: 400 });
  }

  const payload = body as {
    sopText?: unknown;
    sampleId?: unknown;
    scenario?: unknown;
    history?: unknown;
    message?: unknown;
  };

  const sopText = readSopText(payload.sopText);
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (!sopText || !isScenario(payload.scenario) || !isHistory(payload.history) || !message) {
    return Response.json(
      { error: "Roleplay needs the SOP, scenario, chat history, and a reply." },
      { status: 400 },
    );
  }

  const sampleId = typeof payload.sampleId === "string" ? payload.sampleId : undefined;
  const fallback = coachFallbackRoleplay({
    sopText,
    scenario: payload.scenario,
    history: payload.history,
    message,
    sampleId,
  });

  if (getRuntimeMode() === "demo") {
    const response: RoleplayResponse = { mode: "demo", feedback: fallback };
    return Response.json(response);
  }

  try {
    const raw = await completeJson([
      { role: "system", content: ROLEPLAY_SYSTEM_PROMPT },
      {
        role: "user",
        content: buildRoleplayUserPrompt({
          sopText,
          scenarioTitle: payload.scenario.title,
          situation: payload.scenario.situation,
          employeeRole: payload.scenario.employeeRole,
          history: payload.history,
          message,
        }),
      },
    ]);

    if (!isRoleplayFeedback(raw)) {
      console.error("Live roleplay returned invalid coach feedback");
      const response: RoleplayResponse = { mode: "demo", feedback: fallback };
      return Response.json(response);
    }

    const response: RoleplayResponse = { mode: "live", feedback: raw };
    return Response.json(response);
  } catch (error) {
    console.error("Live roleplay failed", error);
    const response: RoleplayResponse = { mode: "demo", feedback: fallback };
    return Response.json(response);
  }
}
