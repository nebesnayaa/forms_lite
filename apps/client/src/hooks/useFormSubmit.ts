import { useCallback } from "react";
import type { Form } from "@repo/shared-types";
import { useSubmitResponseMutation } from "../services/api";
import { validateAnswers } from "../utils/validation";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
  setSingleAnswer,
  toggleCheckboxAnswer,
  setAnswerErrors,
  resetAnswerDraft,
} from '../features/responses/responsesSlice';

export function useFormSubmit(form: Form | undefined) {
  const dispatch = useAppDispatch();
  const [submitResponse, { isLoading, isSuccess, error: submitError }] =
    useSubmitResponseMutation();

  const answers = useAppSelector((s) => s.responses.answerDraft);
  const answerErrors = useAppSelector((s) => s.responses.errors);

  const handleSubmit = useCallback(async () => {
    if (!form) return;

    const errors = validateAnswers(form.questions, answers);
    if (Object.keys(errors).length > 0) {
      dispatch(setAnswerErrors(errors));
      return;
    }

    const answersArray = form.questions.map((q) => ({
      questionId: q.id,
      values: answers[q.id] ?? [],
    }));

    const result = await submitResponse({ formId: form.id, answers: answersArray });
    if (result.data) {
      dispatch(resetAnswerDraft());
    }
  }, [form, answers, submitResponse, dispatch]);

  return {
    answers,
    answerErrors,
    isLoading,
    isSuccess,
    submitError,
    setSingleAnswer: (questionId: string, value: string) =>
      dispatch(setSingleAnswer({ questionId, value })),
    toggleCheckbox: (questionId: string, value: string) =>
      dispatch(toggleCheckboxAnswer({ questionId, value })),
    handleSubmit,
  };
}