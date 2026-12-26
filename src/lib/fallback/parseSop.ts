export type ParsedSop = {
  title: string;
  headings: string[];
  rules: string[];
  steps: string[];
  prohibitions: string[];
  keywords: string[];
  chunks: string[];
};

const STOPWORDS = new Set([
  "the",
  "and",
  "for",
  "that",
  "with",
  "this",
  "from",
  "your",
  "you",
  "are",
  "was",
  "were",
  "have",
  "has",
  "had",
  "not",
  "but",
  "all",
  "any",
  "can",
  "may",
  "must",
  "shall",
  "will",
  "into",
  "onto",
  "than",
  "then",
  "them",
  "they",
  "their",
  "our",
  "out",
  "about",
  "when",
  "what",
  "which",
  "who",
  "how",
  "why",
  "a",
  "an",
  "to",
  "of",
  "in",
  "on",
  "or",
  "if",
  "is",
  "be",
  "as",
  "by",
  "at",
  "it",
  "do",
  "does",
  "did",
  "so",
  "we",
  "us",
]);

const RULE_PATTERN =
  /\b(must|shall|never|do not|don't|always|required|immediately|prohibited|only if)\b/i;
const STEP_PATTERN = /^(?:\d+[\.\)]\s+|[-*•]\s+)/;

function isHeading(line: string, cleaned: string): boolean {
  if (/^[-*•]\s+/.test(line)) return false;
  if (/^#{1,6}\s+/.test(line)) return true;
  const wordCount = cleaned.split(/\s+/).length;
  const looksLikeTitle = wordCount <= 6 && !/[.!?]$/.test(cleaned);
  if (/^\d+\.\s+[A-Z]/.test(line) && looksLikeTitle) return true;
  if (/^[A-Z][A-Za-z0-9 /&-]{2,60}$/.test(line) && looksLikeTitle) return true;
  return false;
}

function cleanLine(line: string): string {
  return line.replace(STEP_PATTERN, "").replace(/^#+\s*/, "").trim();
}

function unique(values: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const value of values) {
    const key = value.toLowerCase();
    if (!value || seen.has(key)) continue;
    seen.add(key);
    result.push(value);
  }
  return result;
}

function extractKeywords(text: string): string[] {
  const counts = new Map<string, number>();
  const words = text.toLowerCase().match(/[a-z][a-z0-9-]{3,}/g) ?? [];
  for (const word of words) {
    if (STOPWORDS.has(word)) continue;
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 12)
    .map(([word]) => word);
}

function chunkText(text: string): string[] {
  const paragraphs = text
    .split(/\n{2,}/)
    .map((part) => part.replace(/\s+/g, " ").trim())
    .filter((part) => part.length > 40);

  if (paragraphs.length > 0) return paragraphs.slice(0, 8);

  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 30);
  return sentences.slice(0, 8);
}

/** Pull headings, rules, steps, and keywords out of pasted SOP text. */
export function parseSop(raw: string): ParsedSop {
  const text = raw.replace(/\r\n/g, "\n").trim();
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const title =
    cleanLine(lines[0] ?? "Workplace SOP") || "Workplace SOP";

  const headings: string[] = [];
  const steps: string[] = [];
  const rules: string[] = [];
  const prohibitions: string[] = [];

  for (const line of lines.slice(1)) {
    const cleaned = cleanLine(line);
    if (!cleaned) continue;

    if (isHeading(line, cleaned)) {
      headings.push(cleaned);
      continue;
    }

    if (STEP_PATTERN.test(line) || RULE_PATTERN.test(cleaned)) {
      steps.push(cleaned);
    }

    if (RULE_PATTERN.test(cleaned)) {
      rules.push(cleaned);
    }

    if (/\b(never|do not|don't|prohibited)\b/i.test(cleaned)) {
      prohibitions.push(cleaned);
    }
  }

  const fallbackSentences = text
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 35 && sentence.length < 220);

  return {
    title,
    headings: unique(headings).slice(0, 8),
    rules: unique(rules.length > 0 ? rules : fallbackSentences).slice(0, 12),
    steps: unique(steps.length > 0 ? steps : fallbackSentences).slice(0, 12),
    prohibitions: unique(prohibitions).slice(0, 8),
    keywords: extractKeywords(text),
    chunks: chunkText(text),
  };
}

export function detectSampleId(text: string): string | null {
  const normalized = text.toLowerCase();
  if (
    normalized.includes("phishing") &&
    (normalized.includes("security incident") || normalized.includes("report phish"))
  ) {
    return "phishing-incident";
  }
  if (
    normalized.includes("refund") &&
    (normalized.includes("escalation") || normalized.includes("chargeback"))
  ) {
    return "customer-escalation";
  }
  if (
    (normalized.includes("secrets hygiene") || normalized.includes("pull request")) &&
    (normalized.includes("secret") || normalized.includes("force-push"))
  ) {
    return "pr-secrets";
  }
  return null;
}
