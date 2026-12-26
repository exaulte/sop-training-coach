const STEPS = [
  "Parse & Chunk SOP",
  "Extract Core Rules & Scenarios",
  "Build Quiz, Checklist & Roleplay Coach",
];

type WorkflowStepperProps = {
  activeStep: number;
  complete: boolean;
};

export function WorkflowStepper({ activeStep, complete }: WorkflowStepperProps) {
  if (activeStep === 0 && !complete) return null;

  return (
    <section className="rounded-2xl border border-[#d9e1e8] bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-[#12202e]">AI workflow</h2>
      <p className="mt-1 text-sm text-[#5b6b7c]">
        The same three steps run in Live LLM Mode and Interactive Demo Mode.
      </p>
      <ol className="mt-4 grid gap-3">
        {STEPS.map((step, index) => {
          const stepNumber = index + 1;
          const isDone = complete || activeStep > stepNumber;
          const isActive = !complete && activeStep === stepNumber;

          return (
            <li
              key={step}
              className={`flex items-center gap-3 rounded-xl border px-3 py-3 ${
                isDone
                  ? "border-emerald-200 bg-emerald-50"
                  : isActive
                    ? "border-[#0f5f8a] bg-[#eef6fb]"
                    : "border-[#d9e1e8] bg-[#f8fafb]"
              }`}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                  isDone
                    ? "bg-emerald-600 text-white"
                    : isActive
                      ? "bg-[#0f5f8a] text-white"
                      : "bg-white text-[#5b6b7c]"
                }`}
              >
                {isDone ? "✓" : stepNumber}
              </span>
              <span className="text-sm font-medium text-[#12202e]">
                {stepNumber}. {step}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
