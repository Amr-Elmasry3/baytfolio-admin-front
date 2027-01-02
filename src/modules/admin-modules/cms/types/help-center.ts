export type HelpCenterStatus = "active" | "draft";

export interface HelpCenterCategory {
  id: number;
  name: string;
  slug: string;
}

export interface HelpCenterQuestion {
  id: number;
  order?: string;
  question: string;
  questionEn: string;
  answer: string;
  answerEn: string;
  category: string;
  categoryName?: string;
  status: HelpCenterStatus;
}

export interface HelpCenterQuestionInput {
  question: string;
  questionEn: string;
  answer: string;
  answerEn: string;
  category: string;
  status: HelpCenterStatus;
}
