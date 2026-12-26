"use client";

import { useState } from "react";
import { ChecklistPanel } from "@/components/ChecklistPanel";
import { QuizPanel } from "@/components/QuizPanel";
import { RoleplayPanel } from "@/components/RoleplayPanel";
import type { RuntimeMode, TrainingPack } from "@/lib/types";

type TabId = "quiz" | "checklist" | "roleplay";

type TrainingWorkspaceProps = {
  pack: TrainingPack;
  sopText: string;
  sampleId: string | null;
  onModeChange: (mode: RuntimeMode) => void;
};

const TABS: { id: TabId; label: string }[] = [
  { id: "quiz", label: "Scenario Quiz" },
  { id: "checklist", label: "Quick-Reference Checklist" },
  { id: "roleplay", label: "AI Roleplay Micro-Coach" },
];

export function TrainingWorkspace({
  pack,
  sopText,
  sampleId,
  onModeChange,
}: TrainingWorkspaceProps) {
  const [tab, setTab] = useState<TabId>("quiz");

  return (
    <section className="rounded-2xl border border-[#d9e1e8] bg-white p-5 shadow-sm">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0f766e]">
          Training pack
        </p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#12202e]">
          {pack.title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#5b6b7c]">{pack.summary}</p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-full px-3 py-2 text-sm font-medium ${
              tab === item.id
                ? "bg-[#0f5f8a] text-white"
                : "border border-[#d9e1e8] bg-[#f8fafb] text-[#12202e] hover:bg-[#eef6fb]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "quiz" ? <QuizPanel key={pack.title} questions={pack.quiz} /> : null}
      {tab === "checklist" ? (
        <ChecklistPanel key={pack.title} title={pack.title} items={pack.checklist} />
      ) : null}
      {tab === "roleplay" ? (
        <RoleplayPanel
          key={pack.title}
          sopText={sopText}
          sampleId={sampleId}
          scenario={pack.roleplay}
          onModeChange={onModeChange}
        />
      ) : null}
    </section>
  );
}
