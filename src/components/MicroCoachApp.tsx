"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { SopInputPanel } from "@/components/SopInputPanel";
import { TrainingWorkspace } from "@/components/TrainingWorkspace";
import { WorkflowStepper } from "@/components/WorkflowStepper";
import { getSampleById } from "@/lib/samples";
import type { RuntimeMode, TrainingPack } from "@/lib/types";

type MicroCoachAppProps = {
  initialMode: RuntimeMode;
};

function wait(ms: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export function MicroCoachApp({ initialMode }: MicroCoachAppProps) {
  const [mode, setMode] = useState<RuntimeMode>(initialMode);
  const [sopText, setSopText] = useState("");
  const [sampleId, setSampleId] = useState<string | null>(null);
  const [pack, setPack] = useState<TrainingPack | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [workflowComplete, setWorkflowComplete] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/mode")
      .then((response) => response.json())
      .then((data: { mode?: RuntimeMode }) => {
        if (data.mode === "live" || data.mode === "demo") setMode(data.mode);
      })
      .catch(() => {
        // Keep the server-rendered mode if the status request fails.
      });
  }, []);

  function handleSelectSample(id: string) {
    const sample = getSampleById(id);
    if (!sample) return;
    setSampleId(id);
    setSopText(sample.text);
    setError(null);
  }

  function handleSopChange(value: string) {
    setSopText(value);
    setSampleId(null);
  }

  async function handleGenerate() {
    setGenerating(true);
    setError(null);
    setPack(null);
    setWorkflowComplete(false);
    setActiveStep(1);

    try {
      const request = fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sopText, sampleId }),
      });

      await wait(450);
      setActiveStep(2);
      await wait(450);
      setActiveStep(3);

      const response = await request;
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Could not generate a training pack.");
      }

      setPack(data as TrainingPack);
      setMode(data.mode);
      setWorkflowComplete(true);
    } catch (caught) {
      setActiveStep(0);
      setError(caught instanceof Error ? caught.message : "Generation failed.");
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="flex min-h-full flex-col">
      <Header mode={mode} />
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6">
        <section className="rounded-2xl border border-[#d9e1e8] bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-[#0f5f8a]">From policy to practice</p>
          <h2 className="mt-1 max-w-3xl text-2xl font-semibold tracking-tight text-[#12202e] sm:text-3xl">
            Turn any workplace SOP into a quiz, checklist, and roleplay coach.
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-[#5b6b7c] sm:text-base">
            Paste a procedure or load a sample. The app extracts the core rules,
            then builds three practice modules a new hire can use immediately.
          </p>
        </section>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)]">
          <div className="space-y-6">
            <SopInputPanel
              sopText={sopText}
              selectedSampleId={sampleId}
              disabled={generating}
              onChange={handleSopChange}
              onSelectSample={handleSelectSample}
              onGenerate={handleGenerate}
            />
            {error ? (
              <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                {error}
              </p>
            ) : null}
          </div>

          <div className="space-y-6">
            <WorkflowStepper activeStep={activeStep} complete={workflowComplete} />
            {pack ? (
              <TrainingWorkspace
                pack={pack}
                sopText={sopText}
                sampleId={sampleId}
                onModeChange={setMode}
              />
            ) : (
              <section className="rounded-2xl border border-dashed border-[#c5d2dc] bg-white/70 p-6 text-sm leading-6 text-[#5b6b7c]">
                Generate a training pack to open the quiz, checklist, and roleplay
                coach. The workspace stays empty until the three workflow steps finish.
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
