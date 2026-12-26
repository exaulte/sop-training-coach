"use client";

import { SAMPLE_SOPS } from "@/lib/samples";

type SopInputPanelProps = {
  sopText: string;
  selectedSampleId: string | null;
  disabled: boolean;
  onChange: (value: string) => void;
  onSelectSample: (sampleId: string) => void;
  onGenerate: () => void;
};

export function SopInputPanel({
  sopText,
  selectedSampleId,
  disabled,
  onChange,
  onSelectSample,
  onGenerate,
}: SopInputPanelProps) {
  return (
    <section className="rounded-2xl border border-[#d9e1e8] bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-[#12202e]">1. Paste an SOP</h2>
        <p className="mt-1 text-sm leading-6 text-[#5b6b7c]">
          Add a policy, procedure, or training notes. Recruiters can load a sample
          and generate a full practice pack in one click.
        </p>
      </div>

      <div className="mb-4 grid gap-2">
        {SAMPLE_SOPS.map((sample) => {
          const active = selectedSampleId === sample.id;
          return (
            <button
              key={sample.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelectSample(sample.id)}
              className={`rounded-xl border px-3 py-3 text-left transition ${
                active
                  ? "border-[#0f5f8a] bg-[#eef6fb]"
                  : "border-[#d9e1e8] bg-[#f8fafb] hover:border-[#9db4c5]"
              }`}
            >
              <span className="block text-sm font-semibold text-[#12202e]">
                {sample.label}
              </span>
              <span className="mt-1 block text-xs leading-5 text-[#5b6b7c]">
                {sample.blurb}
              </span>
            </button>
          );
        })}
      </div>

      <label className="mb-2 block text-sm font-medium text-[#12202e]" htmlFor="sop-input">
        SOP text
      </label>
      <textarea
        id="sop-input"
        value={sopText}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Paste a workplace SOP, policy, or training notes..."
        className="min-h-64 w-full resize-y rounded-xl border border-[#d9e1e8] bg-[#fbfcfd] px-3 py-3 text-sm leading-6 text-[#12202e] outline-none ring-[#0f5f8a] focus:ring-2"
      />
      <div className="mt-2 flex items-center justify-between text-xs text-[#5b6b7c]">
        <span>{sopText.trim().length} characters</span>
        <span>Minimum 60 characters</span>
      </div>

      <button
        type="button"
        disabled={disabled || sopText.trim().length < 60}
        onClick={onGenerate}
        className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#0f5f8a] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0b4768] disabled:cursor-not-allowed disabled:bg-[#9db4c5]"
      >
        {disabled ? "Generating training pack..." : "Generate training pack"}
      </button>
    </section>
  );
}
