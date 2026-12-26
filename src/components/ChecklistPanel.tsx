"use client";

import { useMemo, useState } from "react";
import type { ChecklistItem } from "@/lib/types";

type ChecklistPanelProps = {
  title: string;
  items: ChecklistItem[];
};

export function ChecklistPanel({ title, items }: ChecklistPanelProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const progress = items.length === 0 ? 0 : Math.round((checkedIds.length / items.length) * 100);

  const grouped = useMemo(() => {
    const groups = new Map<string, ChecklistItem[]>();
    for (const item of items) {
      const current = groups.get(item.group) ?? [];
      current.push(item);
      groups.set(item.group, current);
    }
    return [...groups.entries()];
  }, [items]);

  function toggleItem(id: string) {
    setCheckedIds((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  }

  async function copyMarkdown() {
    const lines = [
      `# ${title} checklist`,
      "",
      ...items.map((item) => {
        const mark = checkedIds.includes(item.id) ? "x" : " ";
        return `- [${mark}] **${item.priority}** — ${item.text}`;
      }),
    ];
    await navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#d9e1e8] bg-[#f8fafb] p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#12202e]">Quick-reference checklist</p>
            <p className="text-sm text-[#5b6b7c]">
              {checkedIds.length} of {items.length} complete
            </p>
          </div>
          <button
            type="button"
            onClick={copyMarkdown}
            className="rounded-lg border border-[#d9e1e8] bg-white px-3 py-2 text-sm font-medium text-[#12202e] hover:bg-[#eef6fb]"
          >
            {copied ? "Copied Markdown" : "Copy as Markdown"}
          </button>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#d9e1e8]">
          <div
            className="h-full rounded-full bg-[#0f766e] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {grouped.map(([group, groupItems]) => (
        <section key={group} className="rounded-xl border border-[#d9e1e8] bg-white p-4">
          <h3 className="text-sm font-semibold text-[#12202e]">{group}</h3>
          <ul className="mt-3 space-y-2">
            {groupItems.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <li key={item.id}>
                  <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#d9e1e8] px-3 py-2 hover:bg-[#f8fafb]">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleItem(item.id)}
                      className="mt-1 h-4 w-4 accent-[#0f5f8a]"
                    />
                    <span className="flex-1 text-sm leading-6 text-[#12202e]">
                      {item.text}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        item.priority === "Critical"
                          ? "bg-rose-50 text-rose-700"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {item.priority}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
