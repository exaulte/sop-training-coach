# SOP-to-Training Micro-Coach

[![Live Demo](https://img.shields.io/badge/Live%20Demo-sop--training--coach.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://sop-training-coach.vercel.app)

Turn a workplace Standard Operating Procedure into three practice modules:

1. A scenario quiz with policy-backed explanations
2. A checkable quick-reference checklist
3. An AI roleplay micro-coach

## Why this exists

Training teams often have accurate SOPs that employees never practice. This app shows a small, explainable pipeline:

**SOP text → parse rules → quiz + checklist + roleplay**

If `GEMINI_API_KEY` is set, the API routes call Gemini. If only `OPENAI_API_KEY` is set, they call OpenAI. If both keys are set, Gemini is preferred. If neither key is set, a deterministic parser still extracts headings, rules, and keywords from whatever text the user pastes, and the three built-in samples return richer tailored scenarios.

## Architecture

```mermaid
flowchart LR
  UI[Next.js UI] --> Generate["POST /api/generate"]
  UI --> Roleplay["POST /api/roleplay"]
  Generate --> Mode{GEMINI_API_KEY or OPENAI_API_KEY set?}
  Roleplay --> Mode
  Mode -->|Gemini| Gemini[Gemini OpenAI-compatible API]
  Mode -->|OpenAI| LLM[OpenAI Chat Completions]
  Mode -->|No| Fallback[Deterministic SOP parser]
  Gemini -->|Invalid or failed| Fallback
  LLM -->|Invalid or failed| Fallback
  Fallback --> Pack[Quiz, checklist, roleplay]
  Gemini --> Pack
  LLM --> Pack
```

The UI also shows the same 3-step workflow in both modes:

1. Parse & Chunk SOP
2. Extract Core Rules & Scenarios
3. Build Quiz, Checklist & Roleplay Coach

## File-by-file structure

```
src/app/page.tsx                      Home page. Reads the runtime mode and renders the app.
src/app/layout.tsx                    Root layout, fonts, and page metadata.
src/app/globals.css                   Light B2B theme tokens and Tailwind import.
src/app/api/generate/route.ts         Builds a training pack from SOP text.
src/app/api/roleplay/route.ts         Returns structured coach feedback for one reply.
src/app/api/mode/route.ts             Reports Live LLM Mode vs Interactive Demo Mode and the active provider.
src/components/MicroCoachApp.tsx      Client state: SOP input, generate flow, workspace.
src/components/Header.tsx             Product title and mode status pill.
src/components/SopInputPanel.tsx      Sample buttons, textarea, and generate action.
src/components/WorkflowStepper.tsx    Visible 3-step generation status.
src/components/TrainingWorkspace.tsx  Tabs for quiz, checklist, and roleplay.
src/components/QuizPanel.tsx          Instant answer checking, score, and reset.
src/components/ChecklistPanel.tsx     Checkboxes, progress bar, copy-as-Markdown.
src/components/RoleplayPanel.tsx      Chat simulation and structured feedback cards.
src/lib/types.ts                      Shared TypeScript types.
src/lib/samples.ts                    Three one-click sample SOPs.
src/lib/mode.ts                       Detects Gemini, OpenAI, or Interactive Demo Mode.
src/lib/validate.ts                   Request and LLM-response guards.
src/lib/fallback/parseSop.ts          Extracts title, headings, rules, steps, keywords.
src/lib/fallback/generateTraining.ts  Builds a demo training pack from parsed SOP text.
src/lib/fallback/samplePacks.ts       Tailored quiz, checklist, and roleplay for samples.
src/lib/fallback/roleplayCoach.ts     Keyword-based coach used in demo mode.
src/lib/llm/openai.ts                 Chat Completions helper for Gemini and OpenAI.
src/lib/llm/prompts.ts                JSON prompts for generate and roleplay.
```

## Local run

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser once the dev server is running.

Optional live LLM mode:

```bash
cp .env.example .env.local
# then set GEMINI_API_KEY or OPENAI_API_KEY in .env.local
# optional: GEMINI_MODEL (defaults to gemini-3.5-flash-lite)
# optional: OPENAI_MODEL (defaults to gpt-4o-mini)
npm run dev
```

Without a key, the status pill reads **Interactive Demo Mode (set GEMINI_API_KEY or OPENAI_API_KEY for live LLM)** and every feature still works.
