import type {
  ChecklistItem,
  QuizQuestion,
  RoleplayFeedback,
  RoleplayScenario,
  TrainingPack,
} from "@/lib/types";

export const MIN_SOP_LENGTH = 60;
export const MAX_SOP_LENGTH = 20000;

export function readSopText(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (text.length < MIN_SOP_LENGTH || text.length > MAX_SOP_LENGTH) return null;
  return text;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isQuizQuestion(value: unknown): value is QuizQuestion {
  if (!value || typeof value !== "object") return false;
  const question = value as QuizQuestion;
  return (
    isNonEmptyString(question.id) &&
    isNonEmptyString(question.scenario) &&
    isNonEmptyString(question.question) &&
    Array.isArray(question.options) &&
    question.options.length === 4 &&
    question.options.every(isNonEmptyString) &&
    Number.isInteger(question.correctIndex) &&
    question.correctIndex >= 0 &&
    question.correctIndex <= 3 &&
    isNonEmptyString(question.explanation)
  );
}

function isChecklistItem(value: unknown): value is ChecklistItem {
  if (!value || typeof value !== "object") return false;
  const item = value as ChecklistItem;
  return (
    isNonEmptyString(item.id) &&
    isNonEmptyString(item.text) &&
    (item.priority === "Critical" || item.priority === "Standard") &&
    isNonEmptyString(item.group)
  );
}

function isRoleplayScenario(value: unknown): value is RoleplayScenario {
  if (!value || typeof value !== "object") return false;
  const scenario = value as RoleplayScenario;
  return (
    isNonEmptyString(scenario.title) &&
    isNonEmptyString(scenario.situation) &&
    isNonEmptyString(scenario.employeeRole) &&
    isNonEmptyString(scenario.openingMessage)
  );
}

export function isTrainingPack(value: unknown): value is Omit<TrainingPack, "mode"> {
  if (!value || typeof value !== "object") return false;
  const pack = value as TrainingPack;
  return (
    isNonEmptyString(pack.title) &&
    isNonEmptyString(pack.summary) &&
    Array.isArray(pack.quiz) &&
    pack.quiz.length >= 3 &&
    pack.quiz.every(isQuizQuestion) &&
    Array.isArray(pack.checklist) &&
    pack.checklist.length >= 4 &&
    pack.checklist.every(isChecklistItem) &&
    isRoleplayScenario(pack.roleplay)
  );
}

export function isRoleplayFeedback(value: unknown): value is RoleplayFeedback {
  if (!value || typeof value !== "object") return false;
  const feedback = value as RoleplayFeedback;
  return (
    isNonEmptyString(feedback.coachMessage) &&
    Array.isArray(feedback.whatWentWell) &&
    feedback.whatWentWell.every(isNonEmptyString) &&
    Array.isArray(feedback.missedSteps) &&
    feedback.missedSteps.every(isNonEmptyString) &&
    isNonEmptyString(feedback.followUp)
  );
}
