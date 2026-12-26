"use client";

import { FormEvent, useState } from "react";
import type {
  ChatTurn,
  RoleplayFeedback,
  RoleplayScenario,
  RuntimeMode,
} from "@/lib/types";

type RoleplayPanelProps = {
  sopText: string;
  sampleId: string | null;
  scenario: RoleplayScenario;
  onModeChange: (mode: RuntimeMode) => void;
};

export function RoleplayPanel({
  sopText,
  sampleId,
  scenario,
  onModeChange,
}: RoleplayPanelProps) {
  const [history, setHistory] = useState<ChatTurn[]>([
    { role: "coach", content: scenario.openingMessage },
  ]);
  const [draft, setDraft] = useState("");
  const [feedback, setFeedback] = useState<RoleplayFeedback | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function sendReply(event: FormEvent) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || sending) return;

    setSending(true);
    setError(null);

    try {
      const response = await fetch("/api/roleplay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sopText,
          sampleId,
          scenario,
          history,
          message,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Roleplay request failed.");
      }

      onModeChange(data.mode);
      setHistory((current) => [
        ...current,
        { role: "employee", content: message },
        { role: "coach", content: data.feedback.coachMessage },
      ]);
      setFeedback(data.feedback);
      setDraft("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not reach the coach.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-4">
      <section className="rounded-xl border border-[#d9e1e8] bg-[#f8fafb] p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#0f766e]">
          {scenario.employeeRole}
        </p>
        <h3 className="mt-1 text-sm font-semibold text-[#12202e]">{scenario.title}</h3>
        <p className="mt-2 text-sm leading-6 text-[#5b6b7c]">{scenario.situation}</p>
      </section>

      <div className="space-y-3 rounded-xl border border-[#d9e1e8] bg-white p-4">
        {history.map((turn, index) => (
          <div
            key={`${turn.role}-${index}`}
            className={`max-w-[92%] rounded-xl px-3 py-2 text-sm leading-6 ${
              turn.role === "coach"
                ? "bg-[#eef6fb] text-[#12202e]"
                : "ml-auto bg-[#0f5f8a] text-white"
            }`}
          >
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide opacity-70">
              {turn.role === "coach" ? "Coach" : "You"}
            </p>
            {turn.content}
          </div>
        ))}
      </div>

      {feedback ? (
        <section className="grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
              What you got right
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-6 text-emerald-950">
              {feedback.whatWentWell.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
              Missed policy step
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-6 text-amber-950">
              {feedback.missedSteps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[#d9e1e8] bg-white p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0f5f8a]">
              Follow-up
            </p>
            <p className="mt-2 text-sm leading-6 text-[#12202e]">{feedback.followUp}</p>
          </div>
        </section>
      ) : null}

      <form onSubmit={sendReply} className="rounded-xl border border-[#d9e1e8] bg-white p-4">
        <label htmlFor="roleplay-reply" className="text-sm font-medium text-[#12202e]">
          Your reply as the employee
        </label>
        <textarea
          id="roleplay-reply"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Write what you would do and say in this situation..."
          className="mt-2 min-h-28 w-full rounded-xl border border-[#d9e1e8] bg-[#fbfcfd] px-3 py-3 text-sm leading-6 outline-none ring-[#0f5f8a] focus:ring-2"
        />
        {error ? <p className="mt-2 text-sm text-rose-700">{error}</p> : null}
        <button
          type="submit"
          disabled={sending || draft.trim().length === 0}
          className="mt-3 rounded-xl bg-[#0f5f8a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0b4768] disabled:bg-[#9db4c5]"
        >
          {sending ? "Coach is reviewing..." : "Send reply"}
        </button>
      </form>
    </div>
  );
}
