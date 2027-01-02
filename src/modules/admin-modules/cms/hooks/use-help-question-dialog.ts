import { useState } from "react";
import { toast } from "@/shared/lib/toast";
import { parseApiError } from "@/shared/api/api-error";
import type {
  HelpCenterQuestion,
  HelpCenterQuestionInput,
} from "../types/help-center";

export function useHelpQuestionDialog(
  saveQuestion: (
    data: HelpCenterQuestionInput,
    selected: HelpCenterQuestion | null,
  ) => Promise<boolean>,
  loadDetails: (question: HelpCenterQuestion) => Promise<HelpCenterQuestion>,
) {
  const [selectedQuestion, setSelectedQuestion] =
    useState<HelpCenterQuestion | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedQuestion(null);
  };
  return {
    selectedQuestion,
    isModalOpen,
    closeModal,
    openModal: () => setIsModalOpen(true),
    editQuestion: (question: HelpCenterQuestion) => {
      void loadDetails(question)
        .then((details) => {
          setSelectedQuestion(details);
          setIsModalOpen(true);
        })
        .catch((error: unknown) => toast.error(parseApiError(error).message));
    },
    saveQuestion: (data: HelpCenterQuestionInput) => {
      void saveQuestion(data, selectedQuestion).then((saved) => {
        if (saved) closeModal();
      });
    },
  };
}
