import { getGeminiModel, getLlmProvider, getOpenAiModel } from "@/lib/mode";

type ChatMessage = {
  role: "system" | "user";
  content: string;
};

type ChatContentPart = {
  type?: string;
  text?: string;
};

type ChatCompletionResponse = {
  choices?: { message?: { content?: string | ChatContentPart[] } }[];
};

const GEMINI_CHAT_URL =
  "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
const OPENAI_CHAT_URL = "https://api.openai.com/v1/chat/completions";

function readMessageContent(
  content: string | ChatContentPart[] | undefined,
): string | null {
  if (typeof content === "string") {
    const text = content.trim();
    return text || null;
  }

  if (Array.isArray(content)) {
    const text = content
      .map((part) => (typeof part?.text === "string" ? part.text : ""))
      .join("")
      .trim();
    return text || null;
  }

  return null;
}

function parseJsonContent(content: string): unknown {
  const trimmed = content.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  const raw = fenced ? fenced[1].trim() : trimmed;
  return JSON.parse(raw) as unknown;
}

async function completeChat(options: {
  url: string;
  apiKey: string;
  model: string;
  providerLabel: string;
  messages: ChatMessage[];
}): Promise<unknown> {
  const response = await fetch(options.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${options.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: options.model,
      temperature: 0.3,
      response_format: { type: "json_object" },
      messages: options.messages,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(
      `${options.providerLabel} request failed (${response.status}): ${detail.slice(0, 200)}`,
    );
  }

  const data = (await response.json()) as ChatCompletionResponse;
  const content = readMessageContent(data.choices?.[0]?.message?.content);
  if (!content) {
    throw new Error(`${options.providerLabel} returned an empty response`);
  }

  return parseJsonContent(content);
}

/** Call the active live provider and parse a JSON object from the reply. */
export async function completeJson(messages: ChatMessage[]): Promise<unknown> {
  const provider = getLlmProvider();

  if (provider === "gemini") {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set");
    }

    return completeChat({
      url: GEMINI_CHAT_URL,
      apiKey,
      model: getGeminiModel(),
      providerLabel: "Gemini",
      messages,
    });
  }

  if (provider === "openai") {
    const apiKey = process.env.OPENAI_API_KEY?.trim();
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is not set");
    }

    return completeChat({
      url: OPENAI_CHAT_URL,
      apiKey,
      model: getOpenAiModel(),
      providerLabel: "OpenAI",
      messages,
    });
  }

  throw new Error("No LLM API key is set");
}
