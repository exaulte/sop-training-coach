import type { LlmProvider, RuntimeMode } from "@/lib/types";

/**
 * Prefer Gemini when both keys are present, otherwise use whichever live key is set.
 * Interactive Demo Mode is used only when neither key is configured.
 */
export function getLlmProvider(): LlmProvider {
  if (process.env.GEMINI_API_KEY?.trim()) return "gemini";
  if (process.env.OPENAI_API_KEY?.trim()) return "openai";
  return "demo";
}

/** Live LLM Mode is used when a Gemini or OpenAI key is present on the server. */
export function getRuntimeMode(): RuntimeMode {
  return getLlmProvider() === "demo" ? "demo" : "live";
}

export function getGeminiModel(): string {
  return process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
}

export function getOpenAiModel(): string {
  return process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
}
