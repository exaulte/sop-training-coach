"use client";

import { useMemo, useState } from "react";
import type { QuizQuestion } from "@/lib/types";

type QuizPanelProps = {
  questions: QuizQuestion[];
};

export function QuizPanel({ questions }: QuizPanelProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const answeredCount = Object.keys(answers).length;
  const score = useMemo(
    () =>
      questions.filter((question) => answers[question.id] === question.correctIndex)
        .length,
    [answers, questions],
  );

  function resetQuiz() {
    setAnswers({});
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-xl border border-[#d9e1e8] bg-[#f8fafb] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#12202e]">Scenario quiz</p>
          <p className="text-sm text-[#5b6b7c]">
            {answeredCount === questions.length
              ? `Score: ${score} / ${questions.length}`
              : `${answeredCount} of ${questions.length} answered`}
          </p>
        </div>
        <button
          type="button"
          onClick={resetQuiz}
          className="rounded-lg border border-[#d9e1e8] bg-white px-3 py-2 text-sm font-medium text-[#12202e] hover:bg-[#eef6fb]"
        >
          Reset quiz
        </button>
      </div>

      {questions.map((question, index) => {
        const selected = answers[question.id];
        const checked = selected !== undefined;

        return (
          <article
            key={question.id}
            className="rounded-xl border border-[#d9e1e8] bg-white p-4"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0f766e]">
              Question {index + 1}
            </p>
            <p className="mt-2 text-sm leading-6 text-[#5b6b7c]">{question.scenario}</p>
            <h3 className="mt-2 text-sm font-semibold text-[#12202e]">
              {question.question}
            </h3>
            <div className="mt-3 grid gap-2">
              {question.options.map((option, optionIndex) => {
                const isSelected = selected === optionIndex;
                const isCorrect = optionIndex === question.correctIndex;
                let styles = "border-[#d9e1e8] bg-[#fbfcfd] hover:border-[#9db4c5]";
                if (checked && isCorrect) styles = "border-emerald-300 bg-emerald-50";
                else if (checked && isSelected && !isCorrect) {
                  styles = "border-rose-300 bg-rose-50";
                }

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={checked}
                    onClick={() =>
                      setAnswers((current) => ({
                        ...current,
                        [question.id]: optionIndex,
                      }))
                    }
                    className={`rounded-lg border px-3 py-2 text-left text-sm leading-6 text-[#12202e] ${styles}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {checked ? (
              <p className="mt-3 rounded-lg bg-[#eef6fb] px-3 py-2 text-sm leading-6 text-[#12202e]">
                {selected === question.correctIndex ? "Correct. " : "Not quite. "}
                {question.explanation}
              </p>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
