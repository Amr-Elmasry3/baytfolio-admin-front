import type { HelpCenterQuestion } from "../types/help-center";

export const filterLocalQuestions = (
  questions: HelpCenterQuestion[],
  search: string,
  category: string,
  status: string,
): HelpCenterQuestion[] => {
  const value = search.trim().toLowerCase();
  return questions.filter((q) => {
    const matchesSearch =
      !value ||
      [q.question, q.questionEn, q.answer, q.answerEn].some((f) =>
        f.toLowerCase().includes(value),
      );
    return (
      matchesSearch &&
      (category === "all" || q.category === category) &&
      (status === "all" || q.status === status)
    );
  });
};
