import type { RuntimeMode } from "@/lib/types";

/** Live LLM Mode is used only when an OpenAI key is present on the server. */
export function getRuntimeMode(): RuntimeMode {
  return process.env.OPENAI_API_KEY?.trim() ? "live" : "demo";
}

export function getOpenAiModel(): string {
  return process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
}
