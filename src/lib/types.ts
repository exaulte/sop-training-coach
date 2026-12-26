export type RuntimeMode = "live" | "demo";

export type LlmProvider = "gemini" | "openai" | "demo";

export type Priority = "Critical" | "Standard";

export type QuizQuestion = {
  id: string;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type ChecklistItem = {
  id: string;
  text: string;
  priority: Priority;
  group: string;
};

export type RoleplayScenario = {
  title: string;
  situation: string;
  employeeRole: string;
  openingMessage: string;
};

export type TrainingPack = {
  title: string;
  summary: string;
  quiz: QuizQuestion[];
  checklist: ChecklistItem[];
  roleplay: RoleplayScenario;
  mode: RuntimeMode;
};

export type ChatTurn = {
  role: "coach" | "employee";
  content: string;
};

export type RoleplayFeedback = {
  coachMessage: string;
  whatWentWell: string[];
  missedSteps: string[];
  followUp: string;
};

export type RoleplayResponse = {
  mode: RuntimeMode;
  feedback: RoleplayFeedback;
};

export type SampleSop = {
  id: string;
  label: string;
  blurb: string;
  text: string;
};
