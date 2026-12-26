import { generateFallbackTraining } from "@/lib/fallback/generateTraining";
import { completeJson } from "@/lib/llm/openai";
import { buildGenerateUserPrompt, GENERATE_SYSTEM_PROMPT } from "@/lib/llm/prompts";
import { getRuntimeMode } from "@/lib/mode";
import type { TrainingPack } from "@/lib/types";
import { isTrainingPack, readSopText } from "@/lib/validate";

function withIds(pack: Omit<TrainingPack, "mode">): Omit<TrainingPack, "mode"> {
  return {
    ...pack,
    quiz: pack.quiz.map((question, index) => ({
      ...question,
      id: question.id || `quiz-${index + 1}`,
    })),
    checklist: pack.checklist.map((item, index) => ({
      ...item,
      id: item.id || `check-${index + 1}`,
      group: item.group || "SOP actions",
    })),
  };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be JSON." }, { status: 400 });
  }

  const payload = body as { sopText?: unknown; sampleId?: unknown };
  const sopText = readSopText(payload.sopText);
  if (!sopText) {
    return Response.json(
      { error: "Paste an SOP with at least 60 characters." },
      { status: 400 },
    );
  }

  const sampleId = typeof payload.sampleId === "string" ? payload.sampleId : undefined;
  const fallback = generateFallbackTraining(sopText, sampleId);

  if (getRuntimeMode() === "demo") {
    return Response.json(fallback);
  }

  try {
    const raw = await completeJson([
      { role: "system", content: GENERATE_SYSTEM_PROMPT },
      { role: "user", content: buildGenerateUserPrompt(sopText) },
    ]);

    if (!isTrainingPack(raw)) {
      console.error("Live generate returned an invalid training pack");
      return Response.json(fallback);
    }

    const pack: TrainingPack = { ...withIds(raw), mode: "live" };
    return Response.json(pack);
  } catch (error) {
    // Keep the recruiter demo working even if the live model call fails.
    console.error("Live generate failed", error);
    return Response.json(fallback);
  }
}
